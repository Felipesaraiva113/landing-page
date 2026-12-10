import json

import httpx
import pytest

from app.config import Settings
from app.github_dispatch import dispatch_welcome


def _settings(**overrides) -> Settings:
    base = {
        "env": "test",
        "github_dispatch_token": "ghp_test",
        "github_dispatch_repo": "Felipesaraiva113/send-e-mails",
        "github_dispatch_url": "https://api.github.com",
        "github_dispatch_timeout": 5.0,
    }
    base.update(overrides)
    return Settings(**base)


async def test_dispatch_skipped_when_not_configured():
    transport = httpx.MockTransport(lambda request: httpx.Response(204))

    result = await dispatch_welcome(
        1,
        "Maria",
        "maria@exemplo.com",
        settings=_settings(github_dispatch_token="", github_dispatch_repo=""),
        transport=transport,
    )

    assert result is False


async def test_dispatch_posts_welcome_payload():
    captured = {}

    def handler(request: httpx.Request) -> httpx.Response:
        captured["method"] = request.method
        captured["url"] = str(request.url)
        captured["authorization"] = request.headers.get("authorization")
        captured["body"] = json.loads(request.content)
        return httpx.Response(204)

    result = await dispatch_welcome(
        7,
        "Maria Silva",
        "maria@exemplo.com",
        settings=_settings(),
        transport=httpx.MockTransport(handler),
    )

    assert result is True
    assert captured["method"] == "POST"
    assert captured["url"] == (
        "https://api.github.com/repos/Felipesaraiva113/send-e-mails/dispatches"
    )
    assert captured["authorization"] == "Bearer ghp_test"
    assert captured["body"] == {
        "event_type": "welcome_email",
        "client_payload": {
            "student_id": 7,
            "nome": "Maria Silva",
            "email": "maria@exemplo.com",
        },
    }


async def test_dispatch_returns_false_on_provider_error():
    transport = httpx.MockTransport(lambda request: httpx.Response(500))

    result = await dispatch_welcome(
        1,
        "Maria",
        "maria@exemplo.com",
        settings=_settings(),
        transport=transport,
    )

    assert result is False


@pytest.mark.asyncio
async def test_create_student_schedules_dispatch(client, monkeypatch):
    calls = []

    async def fake_dispatch(student_id, nome, email):
        calls.append({"student_id": student_id, "nome": nome, "email": email})
        return True

    monkeypatch.setattr("app.api.students.dispatch_welcome", fake_dispatch)

    response = await client.post(
        "/api/students", json={"nome": "Maria Silva", "email": "maria@exemplo.com"}
    )

    assert response.status_code == 201
    assert calls == [
        {
            "student_id": response.json()["id"],
            "nome": "Maria Silva",
            "email": "maria@exemplo.com",
        }
    ]
