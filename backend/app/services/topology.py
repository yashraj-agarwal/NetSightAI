import logging
from collections import deque
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from app.models.device import Device

logger = logging.getLogger(__name__)

class TopologyAnalyzer:
    async def build_graph(self, db: AsyncSession) -> dict:
        """
        Build a simple adjacency list representing the network topology.
        For demonstration, we assume a hierarchical tree where device 1 connects to 2 and 3,
        2 connects to 4 and 5, etc. In a real system, this would come from a Link table.
        """
        result = await db.execute(select(Device.id))
        device_ids = result.scalars().all()
        
        graph = {d_id: [] for d_id in device_ids}
        
        # Simple synthetic topology generation for demo purposes:
        # parent = d_id // 2
        for d_id in device_ids:
            if d_id > 1:
                parent = d_id // 2
                if parent in graph:
                    graph[parent].append(d_id)
                    # For directed impact analysis, we only need parent -> child
                    
        return graph

    async def calculate_impact(self, failed_device_id: int, db: AsyncSession) -> list:
        """
        Perform BFS to find all downstream affected devices if the root_device fails.
        """
        try:
            graph = await self.build_graph(db)
        except Exception as e:
            logger.error(f"Failed to build graph: {e}")
            return []

        if failed_device_id not in graph:
            return []

        affected = []
        queue = deque([failed_device_id])
        
        while queue:
            current = queue.popleft()
            for neighbor in graph.get(current, []):
                affected.append(neighbor)
                queue.append(neighbor)
                
        return affected

topology_analyzer = TopologyAnalyzer()
