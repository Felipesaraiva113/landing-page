import asyncio
import hashlib
import hmac
import time
from dataclasses import dataclass
from typing import Protocol

import redis.asyncio as redis
from fastapi import HTTPException, Request
from fastapi.responses import JSONResponse
from slowapi import Limiter
from slowapi.errors import RateLimitExceeded
from slowapi.util import get_remote_address

from app.config import get_settings

settings = get_settings()


def _parse_rule(spec: str) -> tuple[int, int]:
    amount_text, unit = spec.strip().lower().split("/", 1)
    seconds = {
        "second": 1,
        "minute": 60,
        "hour": 3600,
        "day": 86400,
    }[unit.rstrip("s")]
    return int(amount_text), seconds


@dataclass(frozen=True)
class RateRule:
    amount: int
    seconds: int


def _email_rules() -> list[RateRule]:
    return [
        RateRule(*_parse_rule(settings.rate_limit_email)),
        RateRule(*_parse_rule(settings.rate_limit_email_day)),
    ]


def client_ip(request: Request) -> str:
    return get_remote_address(request)


limiter = Limiter(
    key_func=client_ip,
    storage_uri=settings.rate_limit_storage_url,
    headers_enabled=True,
    strategy="fixed-window",
)


def rate_limit_exceeded_handler(_request: Request, _exc: RateLimitExceeded) -> JSONResponse:
    return JSONResponse(
        status_code=429,
        content={"detail": "Muitas tentativas. Tente novamente em instantes."},
        headers={"Retry-After": "60"},
    )


class Counter(Protocol):
    async def hit(self, key: str, ttl: int) -> int: ...

    async def close(self) -> None: ...


class MemoryCounter:
    def __init__(self) -> None:
        self._values: dict[str, tuple[int, float]] = {}
        self._lock = asyncio.Lock()

    async def hit(self, key: str, ttl: int) -> int:
        now = time.monotonic()
        async with self._lock:
            count, expires_at = self._values.get(key, (0, 0.0))
            if expires_at <= now:
                count = 0
                expires_at = now + ttl
            count += 1
            self._values[key] = (count, expires_at)
            return count

    async def close(self) -> None:
        self._values.clear()


class RedisCounter:
    def __init__(self, url: str) -> None:
        self._client = redis.from_url(url, decode_responses=True)
        self._script = self._client.register_script(
            """
            local count = redis.call('INCR', KEYS[1])
            if count == 1 then
              redis.call('EXPIRE', KEYS[1], ARGV[1])
            end
            return count
            """
        )

    async def hit(self, key: str, ttl: int) -> int:
        return int(await self._script(keys=[key], args=[ttl]))

    async def close(self) -> None:
        await self._client.aclose()


class EmailRateLimiter:
    def __init__(self) -> None:
        self._rules = _email_rules()
        self._storage_url = settings.rate_limit_storage_url
        self._counter: Counter = (
            RedisCounter(self._storage_url)
            if self._storage_url.startswith(("redis://", "rediss://"))
            else MemoryCounter()
        )

    def _digest(self, email: str) -> str:
        return hmac.new(
            settings.email_hash_pepper.encode("utf-8"),
            email.strip().lower().encode("utf-8"),
            hashlib.sha256,
        ).hexdigest()

    async def check(self, email: str) -> None:
        digest = self._digest(email)

        for index, rule in enumerate(self._rules):
            key = f"rl:email:{index}:{digest}"
            try:
                count = await self._counter.hit(key, rule.seconds)
            except Exception:  # noqa: BLE001 - fail-closed independente do driver
                if settings.rate_limit_fail_open:
                    continue
                raise HTTPException(
                    status_code=503,
                    detail="Serviço temporariamente indisponível. Tente novamente.",
                ) from None

            if count > rule.amount:
                raise HTTPException(
                    status_code=429,
                    detail="Muitas tentativas. Tente novamente em instantes.",
                    headers={"Retry-After": str(rule.seconds)},
                )

    async def close(self) -> None:
        await self._counter.close()


email_rate_limiter = EmailRateLimiter()
