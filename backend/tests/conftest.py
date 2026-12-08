import os
import tempfile
from pathlib import Path

import pytest_asyncio
from httpx import ASGITransport, AsyncClient
from sqlalchemy import delete

TEST_DIR = Path(tempfile.mkdtemp(prefix="formacao-python-tests-"))

os.environ.update(
    {
        "ENV": "test",
        "DATABASE_URL": f"sqlite+aiosqlite:///{TEST_DIR / 'test.db'}",
        "AUTO_CREATE_TABLES": "false",
        "CORS_ORIGINS": "http://localhost:5173",
        "ALLOWED_HOSTS": "localhost,127.0.0.1,testserver",
        "RATE_LIMIT_STORAGE_URL": "memory://",
        "RATE_LIMIT_IP": "10000/minute",
        "RATE_LIMIT_IP_HOUR": "10000/hour",
        "RATE_LIMIT_IP_DAY": "10000/day",
        "RATE_LIMIT_EMAIL": "1000/minute",
        "RATE_LIMIT_EMAIL_DAY": "10000/day",
        "RATE_LIMIT_FAIL_OPEN": "false",
        "EMAIL_HASH_PEPPER": "test-pepper",
    }
)

from app.database import SessionLocal, create_tables, engine
from app.main import app
from app.models import Student


@pytest_asyncio.fixture(scope="session", autouse=True)
async def database():
    await create_tables()
    yield
    await engine.dispose()


@pytest_asyncio.fixture(autouse=True)
async def clean_students():
    yield
    async with SessionLocal() as session:
        await session.execute(delete(Student))
        await session.commit()


@pytest_asyncio.fixture
async def client():
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://testserver") as http_client:
        yield http_client
