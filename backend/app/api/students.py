from typing import Annotated

from fastapi import (
    APIRouter,
    BackgroundTasks,
    Depends,
    HTTPException,
    Request,
    Response,
)
from sqlalchemy.exc import IntegrityError
from sqlalchemy.ext.asyncio import AsyncSession

from app.config import get_settings
from app.database import get_session
from app.github_dispatch import dispatch_welcome
from app.models import Student
from app.schemas import StudentCreate, StudentRead
from app.security import email_rate_limiter, limiter

settings = get_settings()

router = APIRouter(prefix="/api", tags=["students"])


@router.post(
    "/students",
    response_model=StudentRead,
    status_code=201,
    responses={
        409: {"description": "E-mail já cadastrado"},
        429: {"description": "Muitas tentativas"},
        503: {"description": "Rate limit indisponível"},
    },
)
@limiter.limit(settings.rate_limit_ip)
@limiter.limit(settings.rate_limit_ip_hour)
@limiter.limit(settings.rate_limit_ip_day)
async def create_student(
    request: Request,
    response: Response,
    payload: StudentCreate,
    background_tasks: BackgroundTasks,
    session: Annotated[AsyncSession, Depends(get_session)],
) -> StudentRead:
    await email_rate_limiter.check(str(payload.email))

    student = Student(nome=payload.nome, email=str(payload.email))
    session.add(student)

    try:
        await session.commit()
    except IntegrityError:
        await session.rollback()
        raise HTTPException(status_code=409, detail="E-mail já cadastrado") from None

    await session.refresh(student)
    background_tasks.add_task(
        dispatch_welcome,
        student.id,
        student.nome,
        student.email,
    )
    return student
