"""Contact data models."""

from sqlalchemy import Boolean
from sqlalchemy import Column
from sqlalchemy import DateTime
from sqlalchemy import ForeignKey
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy import Text
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func

from app.core.database import Base


class Contact(Base):
    """Contact model."""

    __tablename__ = "contacts"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)

    # LinkedIn profile information
    linkedin_url = Column(String, unique=True, nullable=False)
    name = Column(String, nullable=False)
    headline = Column(String, nullable=True)
    current_position = Column(String, nullable=True)
    current_company = Column(String, nullable=True)
    location = Column(String, nullable=True)

    # Contact metadata
    is_active = Column(Boolean, default=True)
    priority_level = Column(Integer, default=1)  # 1-5 scale
    custom_tags = Column(Text, nullable=True)  # JSON array of tags
    notes = Column(Text, nullable=True)

    # Tracking information
    added_at = Column(DateTime(timezone=True), server_default=func.now())
    last_scraped_at = Column(DateTime(timezone=True), nullable=True)
    last_interaction_at = Column(DateTime(timezone=True), nullable=True)

    # Relationships
    user = relationship("User", back_populates="contacts")
    activities = relationship("ContactActivity", back_populates="contact")
    reminders = relationship("Reminder", back_populates="contact")
