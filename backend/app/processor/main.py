import asyncio
import json
import logging
import sys
import os

sys.path.append(os.path.dirname(os.path.dirname(os.path.dirname(__file__))))

from app.core.redis_client import redis_client

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

from app.core.database import async_session
from app.models.telemetry import Telemetry
from app.models.incident import Incident
from sqlalchemy import select

async def process_telemetry(message: dict):
    try:
        device_id = message.get("device_id")
        latency_ms = message.get("latency_ms")
        packet_loss_percent = message.get("packet_loss_percent")

        if device_id is None or latency_ms is None or packet_loss_percent is None:
            logger.warning(f"Invalid telemetry format: {message}")
            return

        async with async_session() as session:
            # Save telemetry
            telemetry = Telemetry(
                device_id=device_id,
                latency_ms=latency_ms,
                packet_loss_percent=packet_loss_percent
            )
            session.add(telemetry)
            
            # Simple anomaly detection: Latency > 100ms OR Packet Loss > 5%
            is_anomaly = latency_ms > 100.0 or packet_loss_percent > 5.0
            
            if is_anomaly:
                # Check if there is an active incident for this device to prevent duplicates
                stmt = select(Incident).where(
                    Incident.device_id == device_id, 
                    Incident.is_resolved == False
                )
                result = await session.execute(stmt)
                existing_incident = result.scalars().first()
                
                if not existing_incident:
                    logger.warning(f"Anomaly detected for device {device_id}: Latency={latency_ms}ms, Loss={packet_loss_percent}%")
                    incident = Incident(
                        device_id=device_id,
                        severity="HIGH",
                        incident_type="PERFORMANCE_DEGRADATION",
                        description=f"High latency ({latency_ms}ms) or packet loss ({packet_loss_percent}%) detected."
                    )
                    session.add(incident)
            
            await session.commit()
            
        # Publish processed event back to Redis for WebSocket broadcast
        await redis_client.publish("processed_telemetry", json.dumps({
            "type": "telemetry",
            "data": message,
            "has_anomaly": is_anomaly
        }))
            
    except Exception as e:
        logger.error(f"Failed to process telemetry: {e}")
        # We don't crash, we just log the failure.

async def main():
    logger.info("Starting Telemetry Processor...")
    while True:
        try:
            pubsub = await redis_client.get_pubsub()
            await pubsub.subscribe("telemetry_stream")
            try:
                async for message in pubsub.listen():
                    if message['type'] == 'message':
                        data = json.loads(message['data'])
                        await process_telemetry(data)
            except asyncio.CancelledError:
                raise
            except Exception as e:
                logger.warning(f"Redis listen error: {e}. Reconnecting...")
                await asyncio.sleep(1)
            finally:
                try:
                    await pubsub.unsubscribe("telemetry_stream")
                except Exception:
                    pass
        except asyncio.CancelledError:
            logger.info("Shutting down Telemetry Processor...")
            break
        except Exception as e:
            logger.error(f"Failed to subscribe: {e}")
            await asyncio.sleep(5)
    
    await redis_client.close()

if __name__ == "__main__":
    asyncio.run(main())
