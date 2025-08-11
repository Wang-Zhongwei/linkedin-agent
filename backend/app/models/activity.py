"""Activity data models."""

import enum

from sqlalchemy import Column
from sqlalchemy import DateTime
from sqlalchemy import Enum
from sqlalchemy import ForeignKey
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy import Text
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func

from app.core.database import Base


class ActivityType(enum.Enum):
    """ActivityType model."""

    POST = "post"
    JOB_CHANGE = "job_change"
    WORK_ANNIVERSARY = "work_anniversary"
    SHARED_ARTICLE = "shared_article"
    COMPANY_UPDATE = "company_update"
    EDUCATION_UPDATE = "education_update"


class ContactActivity(Base):
    """ContactActivity model."""

    __tablename__ = "contact_activities"

    id = Column(Integer, primary_key=True, index=True)
    contact_id = Column(Integer, ForeignKey("contacts.id"), nullable=False)

    # Activity details
    activity_type = Column(Enum(ActivityType), nullable=False)
    title = Column(String, nullable=True)
    content = Column(Text, nullable=True)
    linkedin_url = Column(String, nullable=True)

    # Metadata
    occurred_at = Column(DateTime(timezone=True), nullable=False)
    scraped_at = Column(DateTime(timezone=True), server_default=func.now())

    # AI analysis
    sentiment_score = Column(Integer, nullable=True)  # -100 to 100
    keywords = Column(Text, nullable=True)  # JSON array
    relevance_score = Column(Integer, nullable=True)  # 0-100

    # Relationships
    contact = relationship("Contact", back_populates="activities")
