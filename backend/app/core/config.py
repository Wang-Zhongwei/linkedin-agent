"""Config module."""

from pathlib import Path

from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    """Settings model."""

    # API Configuration
    API_V1_STR: str = "/api/v1"
    PROJECT_NAME: str = "LinkedIn AI Relationship Manager"

    # CORS Configuration
    ALLOWED_ORIGINS: list[str] = [
        "http://localhost:3000",
        "chrome-extension://*",
        "moz-extension://*",
    ]

    # Database Configuration
    DATABASE_URL: str = (
        "postgresql://linkedin_user:linkedin_pass@localhost:5432/linkedin_agent"
    )

    # Redis Configuration
    REDIS_URL: str = "redis://localhost:6379"

    # AI Configuration - No defaults for security
    OPENAI_API_KEY: str = ""
    ANTHROPIC_API_KEY: str = ""
    GEMINI_API_KEY: str = ""

    # Security Configuration - Use environment variables
    SECRET_KEY: str
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30

    # LinkedIn Scraping Configuration
    SCRAPING_DELAY_MIN: int = 2
    SCRAPING_DELAY_MAX: int = 5
    MAX_CONCURRENT_SCRAPES: int = 3

    # Feature Flags
    ENABLE_SCRAPING: bool = True
    ENABLE_AI_REMINDERS: bool = True

    # Environment
    ENVIRONMENT: str = "development"

    # Optional Email Configuration
    SMTP_HOST: str = ""
    SMTP_PORT: int = 587
    SMTP_USER: str = ""
    SMTP_PASSWORD: str = ""
    FROM_EMAIL: str = "noreply@yourapp.com"

    # Logging
    LOG_LEVEL: str = "INFO"
    SENTRY_DSN: str = ""

    class Config:
        """Pydantic configuration class."""

        # Find the project root and read .env from there
        env_file = Path(__file__).parent.parent.parent.parent / ".env"
        env_file_encoding = "utf-8"


# Global settings instance
settings = Settings()
