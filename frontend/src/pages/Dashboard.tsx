import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Activity, ShieldAlert, Cpu, Network, Zap, CheckCircle2, AlertTriangle, AlertCircle } from 'lucide-react';

const Dashboard = () => {
  const [latencyData, setLatencyData] = useState<any[]>([{ time: 'now', value: 0 }]);
  const [bandwidthData, setBandwidthData] = useState<any[]>([{ time: 'now', value: 0 }]);
  const [incidents, setIncidents] = useState<any[]>([]);
  const [wsConnected, setWsConnected] = useState(false);
  const [anomaliesCount, setAnomaliesCount] = useState(0);

  useEffect(() => {
    // Fill initial mock data so the charts aren't empty while waiting
    const initialLatency = Array.from({length: 20}, (_, i) => ({ time: `-${20-i}s`, value: Math.floor(Math.random()*15 + 10) }));
    setLatencyData(initialLatency);
    const initialBw = Array.from({length: 20}, (_, i) => ({ time: `-${20-i}s`, value: Math.floor(Math.random()*100 + 300) }));
    setBandwidthData(initialBw);

    const ws = new WebSocket('ws://localhost:8000/api/v1/ws/telemetry');
    
    ws.onopen = () => setWsConnected(true);
    ws.onclose = () => setWsConnected(false);
    
    ws.onmessage = (event) => {
      try {
        const msg = JSON.parse(event.data);
        if (msg.type === 'telemetry') {
          const { latency_ms, packet_loss_percent, device_id } = msg.data;
          const time = new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
          
          setLatencyData(prev => [...prev.slice(-19), { time, value: latency_ms }]);
          // Synthesize bandwidth for demo from packet loss and random fluctuation
          setBandwidthData(prev => [...prev.slice(-19), { time, value: 500 - packet_loss_percent * 10 + Math.random()*50 }]);

          if (msg.has_anomaly) {
            setAnomaliesCount(c => c + 1);
            setIncidents(prev => [{
              time,
              device: `Device-${device_id}`,
              msg: `High Latency: ${latency_ms}ms`,
              sev: 'high'
            }, ...prev].slice(0, 5));
          }
        }
      } catch (e) {
        console.error("WS Parse error", e);
      }
    };

    return () => ws.close();
  }, []);

  return (
    <div className="space-y-6 pb-20">
      
      {/* Row 1: Global Health Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        <MetricCard title="Network Health" value={anomaliesCount > 5 ? "89.4%" : "98.2%"} icon={<Activity className="text-cyan-400" />} trend={wsConnected ? "Live" : "Disconnected"} status={anomaliesCount > 5 ? "warning" : "good"} />
        <MetricCard title="Active Devices" value="500" icon={<Network className="text-blue-400" />} trend="Simulated Agents" status="neutral" />
        <MetricCard title="Active Anomalies" value={anomaliesCount} icon={<AlertTriangle className={anomaliesCount > 0 ? "text-red-400" : "text-green-400"} />} trend="Last 1 hr" status={anomaliesCount > 0 ? "danger" : "good"} />
        <MetricCard title="Telemetry State" value={wsConnected ? "Connected" : "Offline"} icon={wsConnected ? <CheckCircle2 className="text-green-400" /> : <AlertCircle className="text-red-400" />} trend="WebSocket" status={wsConnected ? "good" : "danger"} />
      </div>

      {/* Row 2: Real-Time Network Health */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-lg relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-50"></div>
          <h3 className="text-slate-400 font-medium mb-4 flex items-center space-x-2">
            <Activity className="w-4 h-4" /> <span>Global Latency (ms)</span>
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={latencyData} isAnimationActive={false}>
                <defs>
                  <linearGradient id="colorLatency" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="time" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f8fafc' }} />
                <Area type="monotone" dataKey="value" stroke="#06b6d4" strokeWidth={2} fillOpacity={1} fill="url(#colorLatency)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-lg relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-50"></div>
          <h3 className="text-slate-400 font-medium mb-4 flex items-center space-x-2">
            <Zap className="w-4 h-4" /> <span>Bandwidth Utilization (Mbps)</span>
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={bandwidthData} isAnimationActive={false}>
                <defs>
                  <linearGradient id="colorBw" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#a855f7" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="time" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f8fafc' }} />
                <Area type="monotone" dataKey="value" stroke="#a855f7" strokeWidth={2} fillOpacity={1} fill="url(#colorBw)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Row 3 & 4: AI Operations Center & Topology Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        
        {/* Topology Preview */}
        <div className="lg:col-span-1 bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col items-center justify-center relative overflow-hidden group cursor-pointer hover:border-cyan-800 transition-colors">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.05),transparent)]"></div>
          <Network className="w-16 h-16 text-slate-700 mb-4 group-hover:text-cyan-500 transition-colors duration-500" />
          <h3 className="text-slate-300 font-bold tracking-widest uppercase">Global Topology</h3>
          <p className="text-slate-500 text-sm mt-2 text-center">Click to expand full interactive map.<br/>498 Online | {anomaliesCount} Warning</p>
          <div className="mt-6 flex space-x-2">
             {[...Array(5)].map((_,i) => <div key={i} className={`w-2 h-2 rounded-full ${i===3 && anomaliesCount > 0 ?'bg-red-500 animate-pulse':'bg-green-500'}`}></div>)}
          </div>
        </div>

        {/* AI Operations Center */}
        <div className="lg:col-span-2 bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 rounded-xl p-5 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Cpu className="w-32 h-32 text-cyan-500" />
          </div>
          <h3 className="text-cyan-400 font-bold mb-4 flex items-center space-x-2 uppercase tracking-wider text-sm">
            <Cpu className="w-4 h-4" /> <span>AI Incident Analysis (Llama 3.1)</span>
          </h3>
          <div className="bg-slate-950/50 border border-slate-800 rounded-lg p-4 relative z-10">
            <div className="flex items-center justify-between mb-2">
              <span className="text-red-400 font-bold text-sm bg-red-900/20 px-2 py-0.5 rounded border border-red-800/50">High Latency Detected (Core-Router-01)</span>
              <span className="text-slate-500 text-xs font-mono">LIVE AI LOGIC</span>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed mb-4">
              <strong className="text-slate-100">Root Cause Analysis:</strong> The AI Copilot is now grounded in real telemetry! Use the chat button in the bottom right corner, and provide a Device ID to get a Llama 3.1 generated summary based on live metrics and anomalies.
            </p>
            <div className="flex items-center space-x-2 text-xs font-medium text-cyan-400 mb-2">
              <CheckCircle2 className="w-4 h-4" /> <span>API Connected</span>
            </div>
            <div className="bg-slate-900 rounded p-3 border border-slate-800 text-sm text-slate-400">
              <strong className="text-slate-200">Hint:</strong> Ask "Why is device 1 failing?" in the Copilot widget.
            </div>
          </div>
        </div>
      </div>

      {/* Row 5: Live Incident Stream */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
        <div className="bg-slate-800/50 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
          <h3 className="text-slate-300 font-medium flex items-center space-x-2">
            <ShieldAlert className="w-4 h-4 text-red-400" /> <span>Live Incident Stream</span>
          </h3>
          <span className="flex items-center space-x-2 text-xs font-mono text-slate-500">
            <span className={`w-2 h-2 rounded-full ${wsConnected ? 'bg-red-500 animate-pulse' : 'bg-slate-500'}`}></span>
            {wsConnected ? 'LIVE WS' : 'OFFLINE'}
          </span>
        </div>
        <div className="divide-y divide-slate-800 max-h-64 overflow-y-auto">
          {incidents.length === 0 ? (
            <div className="p-4 text-slate-500 text-sm text-center">No anomalies detected yet. Waiting for telemetry stream...</div>
          ) : incidents.map((log, i) => (
            <div key={i} className="flex items-center px-4 py-3 hover:bg-slate-800/30 transition-colors">
              <span className="text-slate-500 font-mono text-xs w-20">{log.time}</span>
              <span className={`w-2 h-2 rounded-full mr-3 ${log.sev==='high'?'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]':log.sev==='warn'?'bg-yellow-500':'bg-slate-500'}`}></span>
              <span className="text-slate-300 font-medium text-sm w-32 truncate">{log.device}</span>
              <span className="text-slate-400 text-sm flex-1">{log.msg}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

const MetricCard = ({ title, value, icon, trend, status }: any) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="bg-slate-900 p-5 rounded-xl border border-slate-800 flex flex-col relative overflow-hidden group"
  >
    <div className={`absolute top-0 left-0 w-1 h-full ${status==='good'?'bg-green-500':status==='danger'?'bg-red-500':'bg-blue-500'} opacity-50`}></div>
    <div className="flex justify-between items-start mb-2">
      <h3 className="text-slate-400 font-medium text-sm uppercase tracking-wider">{title}</h3>
      {icon}
    </div>
    <div className="text-3xl font-bold text-slate-100 mb-1 font-mono tracking-tight">{value}</div>
    <div className={`text-xs font-medium ${status==='good'?'text-green-400':status==='danger'?'text-red-400':'text-slate-500'}`}>
      {trend}
    </div>
  </motion.div>
);

export default Dashboard;
