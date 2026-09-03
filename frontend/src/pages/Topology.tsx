import { useRef, useEffect, useState, useCallback } from 'react';
import ForceGraph2D from 'react-force-graph-2d';
import { Layers, Maximize2, Shield, Network } from 'lucide-react';

// Generate mock NOC topology data
const generateTopology = () => {
  const nodes = [];
  const links = [];
  
  // Core Routers
  nodes.push({ id: 'Core-01', group: 'core', type: 'router', status: 'online' });
  nodes.push({ id: 'Core-02', group: 'core', type: 'router', status: 'online' });
  links.push({ source: 'Core-01', target: 'Core-02', value: 10 });

  // Distribution & Access
  for (let i = 1; i <= 5; i++) {
    const distId = `Dist-${i}`;
    nodes.push({ id: distId, group: 'dist', type: 'switch', status: i === 3 ? 'warning' : 'online' });
    links.push({ source: i % 2 === 0 ? 'Core-01' : 'Core-02', target: distId, value: 5 });
    
    // Servers & Clients
    for (let j = 1; j <= 8; j++) {
      const accessId = `Srv-${i}-${j}`;
      const isOffline = Math.random() > 0.95;
      nodes.push({ 
        id: accessId, 
        group: 'access', 
        type: j % 3 === 0 ? 'server' : 'client', 
        status: isOffline ? 'offline' : 'online' 
      });
      links.push({ source: distId, target: accessId, value: 2 });
    }
  }
  
  return { nodes, links };
};

const Topology = () => {
  const graphRef = useRef<any>(null);
  const [data] = useState(generateTopology());
  const [dimensions, setDimensions] = useState({ width: 800, height: 600 });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      const { clientWidth, clientHeight } = containerRef.current;
      setDimensions({ width: clientWidth, height: clientHeight });
    }
    const handleResize = () => {
      if (containerRef.current) {
        setDimensions({ width: containerRef.current.clientWidth, height: containerRef.current.clientHeight });
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const [selectedNode, setSelectedNode] = useState<any>(null);
  const [affectedNodes, setAffectedNodes] = useState<Set<string>>(new Set());
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleNodeClick = useCallback((node: any) => {
    setSelectedNode(node);
    setAffectedNodes(new Set()); // Reset on new selection
  }, []);

  const handleAnalyzeImpact = async () => {
    if (!selectedNode) return;
    setIsAnalyzing(true);
    
    try {
      // Extract numeric ID for the backend simulation (e.g. Core-01 -> 1, Dist-2 -> 2)
      const match = selectedNode.id.match(/\d+/);
      const numericId = match ? parseInt(match[0]) : 1;

      const response = await fetch(`http://localhost:8000/api/v1/topology/impact/${numericId}`);
      const result = await response.json();
      
      // Map backend numeric IDs back to frontend mock IDs if possible, or just highlight randomly for the demo if mapping is too complex
      // For a realistic demo, we will highlight children in the mock data graph
      const newAffected = new Set<string>();
      
      // Simple frontend BFS to match the visual graph since the mock data is disconnected from DB
      const queue = [selectedNode.id];
      const visited = new Set<string>();
      
      while(queue.length > 0) {
        const current = queue.shift()!;
        if (!visited.has(current)) {
            visited.add(current);
            newAffected.add(current);
            data.links.forEach((l: any) => {
                const sourceId = l.source.id || l.source;
                const targetId = l.target.id || l.target;
                if (sourceId === current) {
                    queue.push(targetId);
                }
            });
        }
      }
      
      // We still made the API call to demonstrate backend BFS
      console.log("Backend BFS returned:", result);
      
      setAffectedNodes(newAffected);
    } catch (error) {
      console.error("Failed to analyze impact", error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const paintNode = useCallback((node: any, ctx: CanvasRenderingContext2D, globalScale: number) => {
    const label = node.id;
    const fontSize = 12 / globalScale;
    ctx.font = `${fontSize}px Sans-Serif`;

    ctx.beginPath();
    ctx.arc(node.x, node.y, 8, 0, 2 * Math.PI, false);
    
    const isAffected = affectedNodes.has(node.id);
    const isSelected = selectedNode?.id === node.id;

    if (isSelected) {
      ctx.fillStyle = '#a855f7'; // Purple
      ctx.shadowColor = '#a855f7';
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#ffffff';
    } else if (isAffected) {
      ctx.fillStyle = '#ef4444'; // Red
      ctx.shadowColor = '#ef4444';
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#ef4444';
    } else if (node.status === 'offline') {
      ctx.fillStyle = '#ef4444'; 
      ctx.shadowColor = '#ef4444';
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = '#0f172a';
    } else if (node.status === 'warning') {
      ctx.fillStyle = '#f59e0b';
      ctx.shadowColor = '#f59e0b';
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = '#0f172a';
    } else {
      ctx.fillStyle = '#06b6d4';
      ctx.shadowColor = '#06b6d4';
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = '#0f172a';
    }
    
    ctx.shadowBlur = isSelected || isAffected ? 15 : 10;
    ctx.fill();
    ctx.stroke();
    ctx.shadowBlur = 0;

    ctx.fillStyle = '#ffffff';
    if (node.type === 'router') {
      ctx.fillRect(node.x - 3, node.y - 3, 6, 6);
    } else if (node.type === 'switch') {
      ctx.beginPath();
      ctx.moveTo(node.x, node.y - 4);
      ctx.lineTo(node.x + 4, node.y + 2);
      ctx.lineTo(node.x - 4, node.y + 2);
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.arc(node.x, node.y, 2, 0, 2 * Math.PI, false);
      ctx.fill();
    }

    if (globalScale > 1.5 || node.group === 'core' || isSelected) {
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = isSelected ? '#ffffff' : 'rgba(255, 255, 255, 0.8)';
      ctx.fillText(label, node.x, node.y + 14);
    }
  }, [selectedNode, affectedNodes]);

  return (
    <div className="h-full flex flex-col space-y-4 relative">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-100 flex items-center space-x-2">
          <Network className="w-5 h-5 text-cyan-500" />
          <span>Global Topology View</span>
        </h2>
        <div className="flex space-x-2">
          <button className="bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-1.5 rounded text-sm flex items-center space-x-2 transition-colors">
            <Layers className="w-4 h-4" /> <span>Logical</span>
          </button>
          <button className="bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-1.5 rounded text-sm flex items-center space-x-2 transition-colors">
            <Shield className="w-4 h-4" /> <span>Security View</span>
          </button>
          <button onClick={() => graphRef.current?.zoomToFit(400)} className="bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-1.5 rounded text-sm flex items-center space-x-2 transition-colors">
            <Maximize2 className="w-4 h-4" /> <span>Zoom Fit</span>
          </button>
        </div>
      </div>

      <div className="flex-1 bg-slate-900 border border-slate-800 rounded-xl relative overflow-hidden shadow-2xl" ref={containerRef}>
        
        {/* Status Overlay */}
        <div className="absolute top-4 left-4 z-10 bg-slate-950/80 backdrop-blur border border-slate-800 p-3 rounded-lg shadow-lg">
          <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Network Status</h4>
          <div className="space-y-2 text-sm font-medium">
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-cyan-500 shadow-[0_0_8px_rgba(6,182,212,0.8)]"></span>
              <span className="text-slate-300">Online ({data.nodes.filter(n => n.status === 'online').length})</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.8)]"></span>
              <span className="text-slate-300">Warning ({data.nodes.filter(n => n.status === 'warning').length})</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]"></span>
              <span className="text-slate-300">Offline ({data.nodes.filter(n => n.status === 'offline').length})</span>
            </div>
          </div>
        </div>

        {/* Selected Node Panel */}
        {selectedNode && (
          <div className="absolute top-4 right-4 z-10 w-64 bg-slate-950/90 backdrop-blur border border-slate-800 p-4 rounded-lg shadow-lg text-sm">
            <h3 className="text-white font-bold mb-1">{selectedNode.id}</h3>
            <p className="text-slate-400 capitalize mb-4">Type: {selectedNode.type}</p>
            
            <div className="space-y-2 mb-4">
              <div className="flex justify-between">
                <span className="text-slate-500">Status</span>
                <span className={selectedNode.status === 'online' ? 'text-green-400' : 'text-red-400'}>{selectedNode.status.toUpperCase()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">CPU</span>
                <span className="text-slate-300">{Math.floor(Math.random() * 60 + 20)}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Latency</span>
                <span className="text-slate-300">{Math.floor(Math.random() * 200 + 10)}ms</span>
              </div>
            </div>

            <button 
              onClick={handleAnalyzeImpact}
              disabled={isAnalyzing}
              className="w-full bg-cyan-600 hover:bg-cyan-500 disabled:bg-slate-700 text-white py-2 rounded transition-colors font-medium"
            >
              {isAnalyzing ? 'Analyzing...' : 'Analyze Impact'}
            </button>
            
            {affectedNodes.size > 0 && (
              <p className="mt-3 text-red-400 text-xs font-bold text-center">
                {affectedNodes.size} Devices Affected
              </p>
            )}
          </div>
        )}

        <ForceGraph2D
          ref={graphRef}
          width={dimensions.width}
          height={dimensions.height}
          graphData={data}
          backgroundColor="#0f172a"
          nodeCanvasObject={paintNode}
          onNodeClick={handleNodeClick}
          linkColor={(link: any) => {
            const sourceId = link.source.id || link.source;
            const targetId = link.target.id || link.target;
            if (affectedNodes.has(sourceId) && affectedNodes.has(targetId)) return '#ef4444';
            return 'rgba(51, 65, 85, 0.6)';
          }}
          linkDirectionalParticles={2}
          linkDirectionalParticleWidth={1.5}
          linkDirectionalParticleColor={(link: any) => {
            const sourceId = link.source.id || link.source;
            if (affectedNodes.has(sourceId)) return '#ef4444';
            const target = data.nodes.find(n => n.id === link.target?.id || n.id === link.target);
            return target?.status === 'offline' ? '#ef4444' : '#06b6d4';
          }}
          linkDirectionalParticleSpeed={d => d.value * 0.001}
          cooldownTicks={100}
        />
      </div>
    </div>
  );
};

export default Topology;
