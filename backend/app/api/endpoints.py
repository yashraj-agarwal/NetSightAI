from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func
from typing import List

from app.core.database import get_db
from app.models.device import Device
from app.models.incident import Incident
from app.models.telemetry import Telemetry

from app.services.ai_assistant import ai_assistant

router = APIRouter()

@router.get("/devices")
async def get_devices(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Device))
    devices = result.scalars().all()
    return devices

@router.get("/incidents/active")
async def get_active_incidents(db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(Incident).where(Incident.is_resolved == False).order_by(Incident.created_at.desc())
    )
    incidents = result.scalars().all()
    return incidents

@router.post("/ai/analyze/{device_id}")
async def analyze_device(device_id: int, db: AsyncSession = Depends(get_db)):
    try:
        report = await ai_assistant.generate_troubleshooting_report(device_id, db)
        return report
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

from app.services.topology import topology_analyzer

@router.get("/topology/impact/{device_id}")
async def get_topology_impact(device_id: int, db: AsyncSession = Depends(get_db)):
    try:
        affected_devices = await topology_analyzer.calculate_impact(device_id, db)
        return {"root_device": device_id, "affected_devices": affected_devices, "count": len(affected_devices)}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

