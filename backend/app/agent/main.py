import asyncio
import json
import logging
import random
import sys
import os
from datetime import datetime, timezone

sys.path.append(os.path.dirname(os.path.dirname(os.path.dirname(__file__))))

from app.core.redis_client import redis_client

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

async def collect_telemetry():
    # Mocking telemetry collection for now
    return {
        "device_id": 1,
        "latency_ms": round(random.uniform(10.0, 50.0), 2),
        "packet_loss_percent": round(random.uniform(0.0, 2.0), 2),
        "timestamp": datetime.now(timezone.utc).isoformat()
    }

async def main():
    logger.info("Starting Monitoring Agent...")
    try:
        while True:
            telemetry = await collect_telemetry()
            logger.info(f"Publishing telemetry for device {telemetry['device_id']}")
            await redis_client.publish("telemetry_stream", json.dumps(telemetry))
            await asyncio.sleep(5)  # Collect every 5 seconds
    except asyncio.CancelledError:
        logger.info("Shutting down Monitoring Agent...")
    finally:
        await redis_client.close()

if __name__ == "__main__":
    asyncio.run(main())
