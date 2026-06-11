
import { ShieldAlert, AlertOctagon, Lock, Crosshair, Activity } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const timelineData = [
  { time: '08:00', threats: 12 }, { time: '09:00', threats: 15 }, { time: '10:00', threats: 45 },
  { time: '11:00', threats: 20 }, { time: '12:00', threats: 80 }, { time: '13:00', threats: 15 }
];

const portData = [
  { port: '22 (SSH)', count: 450 }, { port: '80 (HTTP)', count: 320 }, 
  { port: '443 (HTTPS)', count: 210 }, { port: '3389 (RDP)', count: 180 },
  { port: '53 (DNS)', count: 90 }
];

const Security = () => {
  return (
    <div className="space-y-6 pb-20">
      
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-100 flex items-center space-x-2">
          <ShieldAlert className="w-5 h-5 text-red-500" />
          <span>Security Operations Center (SOC)</span>
        </h2>
        <div className="bg-red-900/20 border border-red-800 text-red-400 px-4 py-1.5 rounded-full text-sm font-bold flex items-center space-x-2">
          <AlertOctagon className="w-4 h-4" />
          <span>Risk Score: 78/100 (ELEVATED)</span>
        </div>
      </div>

      {/* Row 1: Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl border-t-4 border-t-red-500">
          <h3 className="text-slate-400 text-sm font-medium mb-1 uppercase tracking-wider">Active Threats</h3>
          <div className="text-3xl font-bold text-slate-100 font-mono">14</div>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl border-t-4 border-t-yellow-500">
          <h3 className="text-slate-400 text-sm font-medium mb-1 uppercase tracking-wider">Blocked IPs</h3>
          <div className="text-3xl font-bold text-slate-100 font-mono">2,845</div>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl border-t-4 border-t-blue-500">
          <h3 className="text-slate-400 text-sm font-medium mb-1 uppercase tracking-wider">Failed Logins</h3>
          <div className="text-3xl font-bold text-slate-100 font-mono">156/hr</div>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl border-t-4 border-t-purple-500">
          <h3 className="text-slate-400 text-sm font-medium mb-1 uppercase tracking-wider">Anomalies Detected</h3>
          <div className="text-3xl font-bold text-slate-100 font-mono">3</div>
        </div>
      </div>

      {/* Row 2: Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        
        {/* Threat Timeline */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg">
          <h3 className="text-slate-300 font-medium mb-4 flex items-center space-x-2">
            <Activity className="w-4 h-4 text-red-400" /> <span>Threat Detection Timeline</span>
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={timelineData}>
                <defs>
                  <linearGradient id="colorThreats" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="time" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f8fafc' }} />
                <Area type="monotone" dataKey="threats" stroke="#ef4444" strokeWidth={2} fill="url(#colorThreats)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Port Scan Analytics */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg">
          <h3 className="text-slate-300 font-medium mb-4 flex items-center space-x-2">
            <Crosshair className="w-4 h-4 text-amber-400" /> <span>Targeted Ports (Last 24h)</span>
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={portData} layout="vertical" margin={{ left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={false} />
                <XAxis type="number" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis dataKey="port" type="category" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip cursor={{ fill: '#1e293b' }} contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f8fafc' }} />
                <Bar dataKey="count" fill="#f59e0b" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Row 3: Security Incidents Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-lg">
        <div className="px-5 py-4 border-b border-slate-800 flex justify-between items-center">
          <h3 className="text-slate-300 font-medium flex items-center space-x-2">
            <Lock className="w-4 h-4 text-cyan-400" /> <span>Latest Security Incidents</span>
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-400">
            <thead className="bg-slate-950/50 text-slate-500 uppercase font-medium">
              <tr>
                <th className="px-5 py-3">Timestamp</th>
                <th className="px-5 py-3">Source IP</th>
                <th className="px-5 py-3">Target Device</th>
                <th className="px-5 py-3">Incident Type</th>
                <th className="px-5 py-3">Severity</th>
                <th className="px-5 py-3">Action Taken</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {[
                { time: '10:05:22', src: '192.168.1.104', dst: 'DB-Server-01', type: 'Multiple Failed Logins (SSH)', sev: 'High', action: 'IP Blocked' },
                { time: '10:01:14', src: '10.0.4.55', dst: 'Core-Switch-A', type: 'Unauthorized SNMP Walk', sev: 'Medium', action: 'Alerted' },
                { time: '09:45:00', src: 'External (China)', dst: 'Firewall-01', type: 'Port Scan (SYN Stealth)', sev: 'High', action: 'Dropped' },
                { time: '08:30:12', src: '192.168.5.12', dst: 'Web-Server-03', type: 'Anomalous Data Exfiltration', sev: 'Critical', action: 'Isolating Host' },
              ].map((inc, i) => (
                <tr key={i} className="hover:bg-slate-800/20 transition-colors">
                  <td className="px-5 py-4 font-mono text-xs">{inc.time}</td>
                  <td className="px-5 py-4 font-mono text-xs text-cyan-400">{inc.src}</td>
                  <td className="px-5 py-4 font-medium text-slate-300">{inc.dst}</td>
                  <td className="px-5 py-4">{inc.type}</td>
                  <td className="px-5 py-4">
                    <span className={`px-2 py-1 rounded text-xs font-bold ${
                      inc.sev === 'Critical' ? 'bg-purple-900/30 text-purple-400 border border-purple-800' :
                      inc.sev === 'High' ? 'bg-red-900/30 text-red-400 border border-red-800' :
                      'bg-amber-900/30 text-amber-400 border border-amber-800'
                    }`}>
                      {inc.sev}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <span className="text-slate-300">{inc.action}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};

export default Security;
