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

  const paintNode = useCallback((node: any, ctx: CanvasRenderingContext2D, globalScale: number) => {
    const label = node.id;
    const fontSize = 12 / globalScale;
    ctx.font = `${fontSize}px Sans-Serif`;

    // Draw Node Body
    ctx.beginPath();
    ctx.arc(node.x, node.y, 8, 0, 2 * Math.PI, false);
    
    if (node.status === 'offline') {
      ctx.fillStyle = '#ef4444'; // Red
      ctx.shadowColor = '#ef4444';
    } else if (node.status === 'warning') {
      ctx.fillStyle = '#f59e0b'; // Amber
      ctx.shadowColor = '#f59e0b';
    } else {
      ctx.fillStyle = '#06b6d4'; // Cyan
      ctx.shadowColor = '#06b6d4';
    }
    
    ctx.shadowBlur = 10;
    ctx.fill();
    ctx.shadowBlur = 0; // Reset
    
    // Node Border
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = '#0f172a';
    ctx.stroke();

    // Draw Icon Indicator (Simplified Canvas Drawing for Router/Switch/Server)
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

    // Label
    if (globalScale > 1.5 || node.group === 'core') {
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
      ctx.fillText(label, node.x, node.y + 14);
    }
  }, []);

  return (
    <div className="h-full flex flex-col space-y-4">
      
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

        <ForceGraph2D
          ref={graphRef}
          width={dimensions.width}
          height={dimensions.height}
          graphData={data}
          backgroundColor="#0f172a" // slate-900
          nodeCanvasObject={paintNode}
          linkColor={() => 'rgba(51, 65, 85, 0.6)'} // slate-700
          linkDirectionalParticles={2}
          linkDirectionalParticleWidth={1.5}
          linkDirectionalParticleColor={(link: any) => {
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
