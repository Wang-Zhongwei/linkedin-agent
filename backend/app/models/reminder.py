"""Reminder data models."""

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


class ReminderType(enum.Enum):
    """ReminderType model."""

    CONGRATULATE = "congratulate"
    FOLLOW_UP = "follow_up"
    ENGAGE_CONTENT = "engage_content"
    RECONNECT = "reconnect"
    OPPORTUNITY = "opportunity"


class ReminderStatus(enum.Enum):
    """ReminderStatus model."""

    PENDING = "pending"
    VIEWED = "viewed"
    COMPLETED = "completed"
    DISMISSED = "dismissed"


class Reminder(Base):
    """Reminder model."""

    __tablename__ = "reminders"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    contact_id = Column(Integer, ForeignKey("contacts.id"), nullable=False)

    # Reminder details
    reminder_type = Column(Enum(ReminderType), nullable=False)
    title = Column(String, nullable=False)
    description = Column(Text, nullable=True)
    suggested_message = Column(Text, nullable=True)

    # Status and scheduling
    status = Column(Enum(ReminderStatus), default=ReminderStatus.PENDING)
    priority_score = Column(Integer, default=50)  # 0-100
    scheduled_for = Column(DateTime(timezone=True), nullable=True)

    # AI metadata
    confidence_score = Column(Integer, nullable=True)  # 0-100
    trigger_activity_id = Column(
        Integer, ForeignKey("contact_activities.id"), nullable=True
    )

    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    viewed_at = Column(DateTime(timezone=True), nullable=True)
    completed_at = Column(DateTime(timezone=True), nullable=True)

    # Relationships
    user = relationship("User", back_populates="reminders")
    contact = relationship("Contact", back_populates="reminders")
    trigger_activity = relationship("ContactActivity")
