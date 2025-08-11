"""Api module."""

from fastapi import APIRouter

from app.api.v1.endpoints import ai
from app.api.v1.endpoints import contacts
from app.api.v1.endpoints import reminders
from app.api.v1.endpoints import scraping
from app.api.v1.endpoints import users

# Create main API router
api_router = APIRouter()

# Include endpoint routers
api_router.include_router(users.router, prefix="/users", tags=["users"])
api_router.include_router(contacts.router, prefix="/contacts", tags=["contacts"])
api_router.include_router(reminders.router, prefix="/reminders", tags=["reminders"])
api_router.include_router(scraping.router, prefix="/scraping", tags=["scraping"])
api_router.include_router(ai.router, prefix="/ai", tags=["ai"])
