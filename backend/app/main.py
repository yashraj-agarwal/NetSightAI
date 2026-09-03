import asyncio
import json
import logging
from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
import uvicorn

from app.api.endpoints import router as api_router
from app.core.redis_client import redis_client

logger = logging.getLogger(__name__)

app = FastAPI(
    title="NetSight AI API",
    description="Intelligent Network Monitoring & Diagnostics Platform API",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(api_router, prefix="/api/v1")

active_connections = set()

@app.websocket("/api/v1/ws/telemetry")
async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()
    active_connections.add(websocket)
    try:
        while True:
            # We just keep the connection open. The server pushes data to clients.
            await websocket.receive_text()
    except WebSocketDisconnect:
        active_connections.remove(websocket)
    except Exception as e:
        logger.error(f"WebSocket error: {e}")
        if websocket in active_connections:
            active_connections.remove(websocket)

async def redis_listener():
    """Background task to listen for processed telemetry and broadcast to WebSockets."""
    try:
        pubsub = await redis_client.get_pubsub()
        await pubsub.subscribe("processed_telemetry")
        async for message in pubsub.listen():
            if message["type"] == "message":
                data = message["data"]
                # Broadcast to all connected clients
                disconnected = set()
                for connection in active_connections:
                    try:
                        await connection.send_text(data)
                    except Exception:
                        disconnected.add(connection)
                
                for dead_conn in disconnected:
                    active_connections.remove(dead_conn)
    except asyncio.CancelledError:
        pass
    except Exception as e:
        logger.error(f"Redis listener failed: {e}")

@app.on_event("startup")
async def startup_event():
    asyncio.create_task(redis_listener())

@app.on_event("shutdown")
async def shutdown_event():
    await redis_client.close()

@app.get("/api/v1/health")
async def health_check():
    return {"status": "healthy", "service": "NetSight AI API"}

if __name__ == "__main__":
    uvicorn.run("app.main:app", host="0.0.0.0", port=8000, reload=True)
