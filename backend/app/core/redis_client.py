# pyrefly: ignore [missing-import]
import redis.asyncio as redis
from app.core.config import settings

class RedisClient:
    def __init__(self):
        self.pool = redis.ConnectionPool.from_url(
            f"redis://{settings.REDIS_HOST}:{settings.REDIS_PORT}/0",
            decode_responses=True
        )
        self.client = redis.Redis.from_pool(self.pool)

    async def publish(self, channel: str, message: str):
        await self.client.publish(channel, message)

    async def get_pubsub(self):
        return self.client.pubsub()

    async def close(self):
        await self.client.aclose()

redis_client = RedisClient()
