import asyncio

import pytest
from sqlalchemy import func, select

from app.database import SessionLocal
from app.models import Student


async def create_student(client, nome: str, email: str):
    return await client.post("/api/students", json={"nome": nome, "email": email})


async def count_students() -> int:
    async with SessionLocal() as session:
        return await session.scalar(select(func.count()).select_from(Student))


@pytest.mark.asyncio
async def test_create_student_returns_201_and_persists(client):
    response = await create_student(client, "Maria Silva", "maria@exemplo.com")

    assert response.status_code == 201
    body = response.json()
    assert body["id"] > 0
    assert body["nome"] == "Maria Silva"
    assert body["email"] == "maria@exemplo.com"
    assert await count_students() == 1


@pytest.mark.asyncio
async def test_duplicate_email_returns_409(client):
    first = await create_student(client, "Maria Silva", "maria@exemplo.com")
    second = await create_student(client, "Outra Pessoa", "MARIA@exemplo.com")

    assert first.status_code == 201
    assert second.status_code == 409
    assert second.json()["detail"] == "E-mail já cadastrado"
    assert await count_students() == 1


@pytest.mark.asyncio
async def test_invalid_payload_returns_422(client):
    short_name = await create_student(client, "A", "maria@exemplo.com")
    bad_email = await create_student(client, "Maria Silva", "nao-e-email")
    extra_field = await client.post(
        "/api/students",
        json={"nome": "Maria Silva", "email": "maria@exemplo.com", "admin": True},
    )

    assert short_name.status_code == 422
    assert bad_email.status_code == 422
    assert extra_field.status_code == 422


@pytest.mark.asyncio
async def test_sql_injection_payload_is_stored_as_text(client):
    payload = "Robert'); DROP TABLE students;--"
    response = await create_student(client, payload, "seguro@exemplo.com")

    assert response.status_code == 201
    assert await count_students() == 1

    async with SessionLocal() as session:
        student = await session.scalar(select(Student))
        assert student is not None
        assert student.nome == payload


@pytest.mark.asyncio
async def test_concurrent_distinct_students(client):
    responses = await asyncio.gather(
        *(
            create_student(client, f"Aluno {index}", f"aluno{index}@exemplo.com")
            for index in range(8)
        )
    )

    assert all(response.status_code == 201 for response in responses)
    assert await count_students() == 8


@pytest.mark.asyncio
async def test_concurrent_same_email_creates_single_row(client):
    responses = await asyncio.gather(
        *(
            create_student(client, "Aluno Repetido", "repetido@exemplo.com")
            for _ in range(5)
        )
    )

    statuses = sorted(response.status_code for response in responses)
    assert statuses.count(201) == 1
    assert statuses.count(409) == 4
    assert await count_students() == 1
