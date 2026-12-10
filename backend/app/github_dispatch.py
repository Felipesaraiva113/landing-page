from __future__ import annotations

import logging
from typing import Any

import httpx

from app.config import Settings, get_settings

logger = logging.getLogger("formacao_python.github_dispatch")


async def dispatch_welcome(
    student_id: int,
    nome: str,
    email: str,
    *,
    settings: Settings | None = None,
    transport: httpx.AsyncBaseTransport | None = None,
) -> bool:
    current = settings or get_settings()
    if not current.github_dispatch_enabled:
        logger.info(
            "github_dispatch_skipped student_id=%s reason=not_configured", student_id
        )
        return False

    url = (
        f"{current.github_dispatch_url.rstrip('/')}"
        f"/repos/{current.github_dispatch_repo.strip('/')}/dispatches"
    )
    payload: dict[str, Any] = {
        "event_type": "welcome_email",
        "client_payload": {
            "student_id": student_id,
            "nome": nome,
            "email": email,
        },
    }
    headers = {
        "Accept": "application/vnd.github+json",
        "Authorization": f"Bearer {current.github_dispatch_token}",
        "X-GitHub-Api-Version": "2022-11-28",
    }

    try:
        async with httpx.AsyncClient(
            timeout=current.github_dispatch_timeout, transport=transport
        ) as client:
            response = await client.post(url, json=payload, headers=headers)
    except httpx.HTTPError:
        logger.exception("github_dispatch_error student_id=%s", student_id)
        return False

    if response.status_code not in (200, 201, 204):
        logger.warning(
            "github_dispatch_failed student_id=%s status=%s body=%s",
            student_id,
            response.status_code,
            response.text[:200],
        )
        return False

    logger.info("github_dispatch_ok student_id=%s", student_id)
    return True
