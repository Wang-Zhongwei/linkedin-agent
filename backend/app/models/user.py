"""User data models."""

from sqlalchemy import Boolean
from sqlalchemy import Column
from sqlalchemy import DateTime
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func

from app.core.database import Base


class User(Base):
    """User model."""

    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    linkedin_profile_url = Column(String, nullable=True)

    # Authentication
    hashed_password = Column(String, nullable=True)  # Optional for OAuth
    is_active = Column(Boolean, default=True)

    # LinkedIn session data (encrypted)
    linkedin_session_token = Column(String, nullable=True)

    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    last_sync_at = Column(DateTime(timezone=True), nullable=True)

    # Relationships
    contacts = relationship("Contact", back_populates="user")
    reminders = relationship("Reminder", back_populates="user")
