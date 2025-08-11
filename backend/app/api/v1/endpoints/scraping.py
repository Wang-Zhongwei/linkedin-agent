"""Scraping API endpoints."""

from fastapi import APIRouter
from fastapi import BackgroundTasks
from fastapi import Depends
from fastapi import HTTPException
from fastapi import status
from sqlalchemy.orm import Session

from app.core.config import settings
from app.core.database import get_db

router = APIRouter()


@router.post("/trigger")
async def trigger_manual_scrape(
    background_tasks: BackgroundTasks,
    contact_ids: list[int] = None,
    db: Session = Depends(get_db),
):
    """Manually trigger scraping for specific contacts or all contacts."""
    # TODO: Implement manual scraping trigger with background tasks
    if not settings.ENABLE_SCRAPING:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Scraping service is currently disabled",
        )

    return {
        "message": "Manual scraping trigger endpoint - to be implemented",
        "contact_ids": contact_ids,
        "estimated_completion_minutes": 5,
    }


@router.get("/status")
async def get_scraping_status(db: Session = Depends(get_db)):
    """Get current status of scraping operations."""
    # TODO: Implement scraping status monitoring
    return {
        "is_running": False,
        "last_successful_run": None,
        "contacts_scraped_today": 0,
        "queue_size": 0,
        "next_scheduled_run": None,
    }


@router.get("/logs")
async def get_scraping_logs(
    limit: int = 50, skip: int = 0, db: Session = Depends(get_db)
):
    """Get recent scraping operation logs."""
    # TODO: Implement scraping log retrieval
    return {"logs": [], "total": 0, "limit": limit, "skip": skip}


@router.put("/settings")
async def update_scraping_settings(db: Session = Depends(get_db)):
    """Update scraping frequency and preferences."""
    # TODO: Implement scraping settings update
    return {"message": "Scraping settings update endpoint - to be implemented"}
