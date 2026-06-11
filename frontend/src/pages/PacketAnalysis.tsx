
import { ActivitySquare, Database, Globe, Filter } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend } from 'recharts';

const protocolData = [
  { name: 'HTTPS (443)', value: 4500, color: '#06b6d4' },
  { name: 'HTTP (80)', value: 1200, color: '#3b82f6' },
  { name: 'DNS (53)', value: 800, color: '#8b5cf6' },
  { name: 'SSH (22)', value: 300, color: '#ec4899' },
  { name: 'ICMP', value: 150, color: '#f59e0b' },
];

const packets = [
  { src: '10.0.1.45', dst: '8.8.8.8', proto: 'DNS', port: 53, size: '64 B', time: '10:15:22.104', risk: 'Low' },
  { src: '192.168.1.10', dst: '104.21.34.4', proto: 'HTTPS', port: 443, size: '1.2 KB', time: '10:15:22.089', risk: 'Low' },
  { src: 'External', dst: '10.0.0.5', proto: 'SSH', port: 22, size: '240 B', time: '10:15:21.995', risk: 'High' },
  { src: '10.0.2.100', dst: '10.0.2.255', proto: 'UDP', port: 137, size: '92 B', time: '10:15:21.500', risk: 'Medium' },
  { src: '192.168.5.55', dst: '192.168.1.1', proto: 'ICMP', port: '-', size: '32 B', time: '10:15:20.111', risk: 'Low' },
  { src: 'External', dst: '10.0.0.80', proto: 'HTTP', port: 80, size: '4.5 KB', time: '10:15:19.400', risk: 'Medium' },
  { src: '10.0.1.45', dst: '8.8.4.4', proto: 'DNS', port: 53, size: '72 B', time: '10:15:18.900', risk: 'Low' },
];

const PacketAnalysis = () => {
  return (
    <div className="space-y-6 pb-20 h-full flex flex-col">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-100 flex items-center space-x-2">
          <ActivitySquare className="w-5 h-5 text-purple-400" />
          <span>Packet Analysis Engine</span>
        </h2>
        <div className="flex space-x-2">
          <button className="bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-1.5 rounded text-sm flex items-center space-x-2 transition-colors">
            <Filter className="w-4 h-4" /> <span>Add Filter</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Protocol Distribution */}
        <div className="lg:col-span-1 bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg">
          <h3 className="text-slate-300 font-medium mb-4 flex items-center space-x-2">
            <Globe className="w-4 h-4 text-cyan-400" /> <span>Protocol Distribution</span>
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={protocolData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {protocolData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <RechartsTooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f8fafc' }} />
                <Legend verticalAlign="bottom" height={36} iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Deep Packet Inspection Table */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-xl shadow-lg flex flex-col overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-800 flex justify-between items-center bg-slate-950/50">
            <h3 className="text-slate-300 font-medium flex items-center space-x-2">
              <Database className="w-4 h-4 text-blue-400" /> <span>Live Packet Capture (eth0)</span>
            </h3>
            <span className="flex items-center space-x-2 text-xs font-mono text-slate-500">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span> Capturing
            </span>
          </div>
          <div className="flex-1 overflow-auto">
            <table className="w-full text-left text-sm text-slate-400">
              <thead className="bg-slate-900 sticky top-0 border-b border-slate-800 text-slate-500 uppercase font-medium text-xs">
                <tr>
                  <th className="px-4 py-3">Timestamp</th>
                  <th className="px-4 py-3">Source</th>
                  <th className="px-4 py-3">Destination</th>
                  <th className="px-4 py-3">Proto</th>
                  <th className="px-4 py-3">Port</th>
                  <th className="px-4 py-3">Size</th>
                  <th className="px-4 py-3">Risk</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/50 font-mono text-xs">
                {packets.map((pkt, i) => (
                  <tr key={i} className="hover:bg-slate-800/30 transition-colors cursor-pointer">
                    <td className="px-4 py-3 text-slate-500">{pkt.time}</td>
                    <td className="px-4 py-3 text-cyan-400">{pkt.src}</td>
                    <td className="px-4 py-3 text-blue-400">{pkt.dst}</td>
                    <td className="px-4 py-3 text-slate-300">{pkt.proto}</td>
                    <td className="px-4 py-3 text-slate-400">{pkt.port}</td>
                    <td className="px-4 py-3 text-slate-500">{pkt.size}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-0.5 rounded font-bold ${
                        pkt.risk === 'High' ? 'text-red-400 bg-red-900/20' :
                        pkt.risk === 'Medium' ? 'text-amber-400 bg-amber-900/20' :
                        'text-green-400 bg-green-900/20'
                      }`}>
                        {pkt.risk}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
};

export default PacketAnalysis;
