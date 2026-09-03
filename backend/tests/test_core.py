import pytest
from app.services.topology import topology_analyzer
from app.processor.main import process_telemetry
import json

@pytest.mark.asyncio
async def test_topology_bfs():
    class MockSession:
        async def execute(self, stmt):
            class MockResult:
                def scalars(self):
                    class MockScalars:
                        def all(self):
                            return [1, 2, 3, 4, 5, 6, 7]
                    return MockScalars()
            return MockResult()

    db = MockSession()
    affected = await topology_analyzer.calculate_impact(1, db)
    # BFS from 1 should hit all nodes since parent = child // 2
    assert 2 in affected
    assert 3 in affected
    assert 4 in affected
    
    affected_3 = await topology_analyzer.calculate_impact(3, db)
    assert 6 in affected_3
    assert 7 in affected_3
    assert 2 not in affected_3

@pytest.mark.asyncio
async def test_health_endpoint():
    from httpx import AsyncClient
    from app.main import app
    async with AsyncClient(app=app, base_url="http://test") as ac:
        response = await ac.get("/api/v1/health")
    assert response.status_code == 200
    assert response.json() == {"status": "healthy", "service": "NetSight AI API"}
