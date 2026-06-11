
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Activity, ShieldAlert, Cpu, Network, Zap, CheckCircle2, AlertTriangle } from 'lucide-react';

const latencyData = [
  { time: '10:00', value: 12 }, { time: '10:01', value: 15 }, { time: '10:02', value: 14 },
  { time: '10:03', value: 89 }, { time: '10:04', value: 120 }, { time: '10:05', value: 18 },
  { time: '10:06', value: 14 }, { time: '10:07', value: 11 }
];

const bandwidthData = [
  { time: '10:00', value: 450 }, { time: '10:01', value: 480 }, { time: '10:02', value: 510 },
  { time: '10:03', value: 890 }, { time: '10:04', value: 950 }, { time: '10:05', value: 460 },
  { time: '10:06', value: 430 }, { time: '10:07', value: 440 }
];

const Dashboard = () => {
  return (
    <div className="space-y-6 pb-20">
      
      {/* Row 1: Global Health Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        <MetricCard title="Network Health" value="98.2%" icon={<Activity className="text-cyan-400" />} trend="+0.5%" status="good" />
        <MetricCard title="Active Devices" value="512" icon={<Network className="text-blue-400" />} trend="Online" status="neutral" />
        <MetricCard title="Critical Incidents" value="3" icon={<AlertTriangle className="text-red-400" />} trend="Requires Action" status="danger" />
        <MetricCard title="Bandwidth Avg" value="480 Mbps" icon={<Zap className="text-purple-400" />} trend="Normal load" status="neutral" />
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
              <AreaChart data={latencyData}>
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
              <AreaChart data={bandwidthData}>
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
          <p className="text-slate-500 text-sm mt-2 text-center">Click to expand full interactive map.<br/>498 Online | 14 Warning</p>
          <div className="mt-6 flex space-x-2">
             {[...Array(5)].map((_,i) => <div key={i} className={`w-2 h-2 rounded-full ${i===3?'bg-red-500 animate-pulse':'bg-green-500'}`}></div>)}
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
              <span className="text-slate-500 text-xs font-mono">10:03 AM</span>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed mb-4">
              <strong className="text-slate-100">Root Cause Analysis:</strong> The sudden latency spike to 120ms correlates with an unexpected surge in UDP traffic on interface eth0, indicating a potential DDoS amplification attempt or a misconfigured internal service flooding the network.
            </p>
            <div className="flex items-center space-x-2 text-xs font-medium text-cyan-400 mb-2">
              <CheckCircle2 className="w-4 h-4" /> <span>Confidence Score: 87%</span>
            </div>
            <div className="bg-slate-900 rounded p-3 border border-slate-800 text-sm text-slate-400">
              <strong className="text-slate-200">Suggested Fix:</strong> Implement rate limiting on UDP port 53 and temporarily route Core-Router-01 traffic through scrubbing center.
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
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
            LIVE
          </span>
        </div>
        <div className="divide-y divide-slate-800 max-h-64 overflow-y-auto">
          {[
            { time: '10:04:12', device: 'Core-Router-01', msg: 'Latency exceeded 100ms threshold.', sev: 'high' },
            { time: '10:03:55', device: 'Firewall-FW-02', msg: 'Multiple failed SSH attempts detected.', sev: 'warn' },
            { time: '09:50:11', device: 'Access-Switch-44', msg: 'Port down (GigabitEthernet1/0/2).', sev: 'low' },
            { time: '09:15:00', device: 'DB-Server-01', msg: 'CPU utilization over 90%.', sev: 'warn' },
          ].map((log, i) => (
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
