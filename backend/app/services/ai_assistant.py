import httpx
import logging
import json
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from app.models.device import Device
from app.models.incident import Incident
from app.models.telemetry import Telemetry

logger = logging.getLogger(__name__)

class AIAssistant:
    def __init__(self, provider_url: str = "http://localhost:11434/api/generate", model: str = "llama3.1"):
        self.provider_url = provider_url
        self.model = model

    async def _get_device_context(self, device_id: int, db: AsyncSession) -> dict:
        # Fetch device
        device = await db.get(Device, device_id)
        if not device:
            raise ValueError(f"Device {device_id} not found")

        # Fetch active incidents
        stmt = select(Incident).where(Incident.device_id == device_id, Incident.is_resolved == False)
        result = await db.execute(stmt)
        incidents = result.scalars().all()
        
        # Fetch latest telemetry
        stmt_tel = select(Telemetry).where(Telemetry.device_id == device_id).order_by(Telemetry.timestamp.desc()).limit(5)
        result_tel = await db.execute(stmt_tel)
        telemetry = result_tel.scalars().all()

        return {
            "device": {"ip": device.ip_address, "type": device.device_type, "hostname": device.hostname},
            "incidents": [{"type": i.incident_type, "severity": i.severity, "desc": i.description} for i in incidents],
            "telemetry": [{"latency": t.latency_ms, "loss": t.packet_loss_percent, "time": str(t.timestamp)} for t in telemetry]
        }

    async def generate_troubleshooting_report(self, device_id: int, db: AsyncSession) -> dict:
        try:
            context = await self._get_device_context(device_id, db)
        except Exception as e:
            logger.error(f"Failed to fetch context: {e}")
            return {"error": str(e)}

        prompt = f"""
        Analyze the following network incident and provide a troubleshooting report based ONLY on the provided context.
        
        Context:
        Device: {json.dumps(context['device'])}
        Recent Telemetry: {json.dumps(context['telemetry'])}
        Active Incidents: {json.dumps(context['incidents'])}
        
        Provide your response in JSON format exactly as follows:
        {{
            "observed": "Summary of what is actually happening based on telemetry.",
            "analysis": "Your reasoning based on the observed data.",
            "recommendation": "Actionable next step to fix the issue."
        }}
        If there is not enough data, state "Insufficient telemetry to determine root cause" in the analysis.
        """

        payload = {
            "model": self.model,
            "prompt": prompt,
            "stream": False,
            "format": "json"
        }

        try:
            async with httpx.AsyncClient() as client:
                response = await client.post(self.provider_url, json=payload, timeout=30.0)
                response.raise_for_status()
                data = response.json()
                
                response_str = data.get("response", "{}")
                return json.loads(response_str)
        except Exception as e:
            logger.error(f"AI Assistant failed to generate report: {e}")
            return {
                "observed": "Unable to contact AI provider.",
                "analysis": "AI service offline or unreachable.",
                "recommendation": "Ensure local Ollama service is running."
            }

ai_assistant = AIAssistant()
