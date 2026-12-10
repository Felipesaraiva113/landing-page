from functools import lru_cache

from pydantic import model_validator
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
        case_sensitive=False,
    )

    env: str = "development"
    app_name: str = "Formação Python API"
    database_url: str = "sqlite+aiosqlite:///./data/students.db"
    auto_create_tables: bool = True

    cors_origins: str = "http://localhost:5173,http://127.0.0.1:5173"
    allowed_hosts: str = "localhost,127.0.0.1,testserver"

    rate_limit_storage_url: str = "memory://"
    rate_limit_ip: str = "10/minute"
    rate_limit_ip_hour: str = "100/hour"
    rate_limit_ip_day: str = "300/day"
    rate_limit_email: str = "3/minute"
    rate_limit_email_day: str = "10/day"
    rate_limit_fail_open: bool = False

    email_hash_pepper: str = "dev-only-change-me"
    request_max_bytes: int = 16 * 1024

    github_dispatch_token: str = ""
    github_dispatch_repo: str = ""
    github_dispatch_url: str = "https://api.github.com"
    github_dispatch_timeout: float = 10.0

    db_pool_size: int = 10
    db_max_overflow: int = 20
    db_pool_timeout: int = 30
    db_pool_recycle: int = 1800

    @model_validator(mode="after")
    def validate_production(self):
        if not self.is_production:
            return self

        if len(self.email_hash_pepper) < 32 or self.email_hash_pepper == "dev-only-change-me":
            raise ValueError("Defina um EMAIL_HASH_PEPPER forte em produção")

        if self.database_url.startswith("sqlite"):
            raise ValueError("Use PostgreSQL em produção (DATABASE_URL)")

        if "*" in self.cors_origins_list or "*" in self.allowed_hosts_list:
            raise ValueError("CORS_ORIGINS/ALLOWED_HOSTS não podem ser curinga em produção")

        return self

    @property
    def is_production(self) -> bool:
        return self.env.strip().lower() == "production"

    @property
    def github_dispatch_enabled(self) -> bool:
        return bool(self.github_dispatch_token.strip() and self.github_dispatch_repo.strip())

    @property
    def cors_origins_list(self) -> list[str]:
        return [origin.strip() for origin in self.cors_origins.split(",") if origin.strip()]

    @property
    def allowed_hosts_list(self) -> list[str]:
        return [host.strip() for host in self.allowed_hosts.split(",") if host.strip()]

@lru_cache
def get_settings() -> Settings:
    return Settings()
