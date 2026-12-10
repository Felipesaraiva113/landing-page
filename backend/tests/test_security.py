import pytest
from fastapi import HTTPException
from httpx import ASGITransport, AsyncClient

from app.config import Settings
from app.main import create_app
from app.security import EmailRateLimiter, RateRule


@pytest.mark.asyncio
async def test_health(client):
    response = await client.get("/health")
    assert response.status_code == 200
    body = response.json()
    assert body["status"] == "ok"
    assert body["dispatch"] in {"enabled", "disabled"}


@pytest.mark.asyncio
async def test_security_headers_are_present(client):
    response = await client.post(
        "/api/students",
        json={"nome": "Maria Silva", "email": "maria@exemplo.com"},
    )

    assert response.headers["X-Content-Type-Options"] == "nosniff"
    assert response.headers["X-Frame-Options"] == "DENY"
    assert response.headers["Referrer-Policy"] == "strict-origin-when-cross-origin"
    assert response.headers["X-Request-ID"]


@pytest.mark.asyncio
async def test_content_type_is_enforced(client):
    response = await client.post(
        "/api/students",
        content='{"nome":"Maria Silva","email":"maria@exemplo.com"}',
        headers={"Content-Type": "text/plain"},
    )

    assert response.status_code == 415


@pytest.mark.asyncio
async def test_oversized_body_is_rejected(client):
    payload = {"nome": "A" * 20000, "email": "maria@exemplo.com"}
    response = await client.post("/api/students", json=payload)

    assert response.status_code == 413


@pytest.mark.asyncio
async def test_method_not_allowed(client):
    response = await client.get("/api/students")
    assert response.status_code == 405


@pytest.mark.asyncio
async def test_docs_disabled_in_production():
    production_app = create_app(
        Settings(
            env="production",
            database_url="postgresql+psycopg://app:app@db:5432/landing_page",
            email_hash_pepper="test-pepper-with-at-least-32-characters",
        )
    )
    transport = ASGITransport(app=production_app)

    async with AsyncClient(transport=transport, base_url="http://testserver") as http_client:
        for path in ("/docs", "/redoc", "/openapi.json"):
            response = await http_client.get(path)
            assert response.status_code == 404


@pytest.mark.asyncio
async def test_email_rate_limiter_blocks_after_limit():
    rate_limiter = EmailRateLimiter()
    rate_limiter._rules = [RateRule(amount=1, seconds=60)]

    await rate_limiter.check("limite@exemplo.com")

    with pytest.raises(HTTPException) as exc_info:
        await rate_limiter.check("limite@exemplo.com")

    assert exc_info.value.status_code == 429
    assert exc_info.value.headers["Retry-After"] == "60"

    await rate_limiter.close()


@pytest.mark.asyncio
async def test_invalid_origin_is_not_allowed(client):
    response = await client.post(
        "/api/students",
        json={"nome": "Maria Silva", "email": "maria@exemplo.com"},
        headers={"Origin": "https://evil.example"},
    )

    assert response.status_code == 201
    assert "access-control-allow-origin" not in response.headers
