import logging
import time
import uuid
from contextlib import asynccontextmanager

from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.trustedhost import TrustedHostMiddleware
from fastapi.responses import JSONResponse
from slowapi.errors import RateLimitExceeded
from slowapi.middleware import SlowAPIMiddleware
from sqlalchemy import text

from app.api.students import router as students_router
from app.config import Settings, get_settings
from app.database import SessionLocal, create_tables, engine
from app.security import email_rate_limiter, limiter, rate_limit_exceeded_handler

logger = logging.getLogger("formacao_python")
if not logger.handlers:
    handler = logging.StreamHandler()
    handler.setFormatter(logging.Formatter("%(asctime)s %(levelname)s %(name)s %(message)s"))
    logger.addHandler(handler)
    logger.setLevel(logging.INFO)
    logger.propagate = False


def apply_security_headers(response, request_id: str):
    response.headers["X-Request-ID"] = request_id
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["X-Frame-Options"] = "DENY"
    response.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"
    response.headers["Permissions-Policy"] = "geolocation=(), microphone=(), camera=()"
    return response


def create_app(settings: Settings | None = None) -> FastAPI:
    current = settings or get_settings()
    docs_enabled = not current.is_production

    @asynccontextmanager
    async def lifespan(_app: FastAPI):
        if current.auto_create_tables:
            await create_tables()
        yield
        await email_rate_limiter.close()
        await engine.dispose()

    app = FastAPI(
        title=current.app_name,
        version="1.0.0",
        docs_url="/docs" if docs_enabled else None,
        redoc_url="/redoc" if docs_enabled else None,
        openapi_url="/openapi.json" if docs_enabled else None,
        lifespan=lifespan,
    )

    app.state.limiter = limiter
    app.add_exception_handler(RateLimitExceeded, rate_limit_exceeded_handler)
    app.add_middleware(SlowAPIMiddleware)
    app.add_middleware(
        TrustedHostMiddleware,
        allowed_hosts=current.allowed_hosts_list,
    )
    app.add_middleware(
        CORSMiddleware,
        allow_origins=current.cors_origins_list,
        allow_methods=["POST", "GET", "OPTIONS"],
        allow_headers=["Content-Type", "Accept", "X-Request-ID"],
        expose_headers=["X-Request-ID", "Retry-After"],
        allow_credentials=False,
        max_age=600,
    )

    @app.middleware("http")
    async def request_context(request: Request, call_next):
        request_id = request.headers.get("X-Request-ID") or uuid.uuid4().hex
        request.state.request_id = request_id
        started_at = time.perf_counter()

        content_length = request.headers.get("content-length")
        if content_length:
            try:
                body_size = int(content_length)
            except ValueError:
                body_size = None
            if body_size is not None and body_size > current.request_max_bytes:
                return apply_security_headers(
                    JSONResponse(
                        status_code=413,
                        content={"detail": "Requisição muito grande."},
                    ),
                    request_id,
                )

        if request.url.path == "/api/students" and request.method == "POST":
            content_type = request.headers.get("content-type", "").split(";")[0].strip().lower()
            if content_type != "application/json":
                return apply_security_headers(
                    JSONResponse(
                        status_code=415,
                        content={"detail": "Content-Type deve ser application/json."},
                    ),
                    request_id,
                )

        response = await call_next(request)

        apply_security_headers(response, request_id)

        duration_ms = (time.perf_counter() - started_at) * 1000
        logger.info(
            "request_completed",
            extra={
                "request_id": request_id,
                "method": request.method,
                "path": request.url.path,
                "status": response.status_code,
                "duration_ms": round(duration_ms, 2),
            },
        )
        return response

    @app.exception_handler(Exception)
    async def unhandled_exception_handler(request: Request, exc: Exception):
        request_id = getattr(request.state, "request_id", None)
        logger.exception("unhandled_error", extra={"request_id": request_id})
        return JSONResponse(
            status_code=500,
            content={"detail": "Erro interno. Tente novamente."},
            headers={"X-Request-ID": request_id} if request_id else None,
        )

    app.include_router(students_router)

    @app.get("/health", include_in_schema=False)
    async def health() -> dict[str, str]:
        async with SessionLocal() as session:
            await session.execute(text("SELECT 1"))
        return {
            "status": "ok",
            "dispatch": "enabled" if current.github_dispatch_enabled else "disabled",
        }

    return app


app = create_app()
