import asyncio
import json
import logging
import sys
import os

sys.path.append(os.path.dirname(os.path.dirname(os.path.dirname(__file__))))

from app.core.redis_client import redis_client

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

async def process_telemetry(message: dict):
    logger.info(f"Processing telemetry: {message}")
    # TODO: Write to PostgreSQL, evaluate health score, trigger incident if necessary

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
