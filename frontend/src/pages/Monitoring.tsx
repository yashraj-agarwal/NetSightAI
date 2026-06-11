
import { Monitor, Server, Cpu, HardDrive, Wifi } from 'lucide-react';

const devices = [
  { name: 'Core-Router-01', type: 'Router', ip: '10.0.0.1', health: 98, uptime: '45d 12h', cpu: 24, mem: 45, lat: 12 },
  { name: 'Core-Router-02', type: 'Router', ip: '10.0.0.2', health: 99, uptime: '120d 4h', cpu: 18, mem: 30, lat: 11 },
  { name: 'Dist-Switch-A', type: 'Switch', ip: '10.0.1.1', health: 95, uptime: '30d 1h', cpu: 45, mem: 60, lat: 15 },
  { name: 'Dist-Switch-B', type: 'Switch', ip: '10.0.1.2', health: 72, uptime: '14d 5h', cpu: 85, mem: 92, lat: 45 },
  { name: 'DB-Cluster-01', type: 'Server', ip: '192.168.10.5', health: 100, uptime: '365d 0h', cpu: 12, mem: 24, lat: 2 },
  { name: 'Web-Server-01', type: 'Server', ip: '192.168.5.10', health: 88, uptime: '10d 2h', cpu: 65, mem: 75, lat: 18 },
  { name: 'Firewall-Main', type: 'Firewall', ip: '10.0.0.254', health: 99, uptime: '200d 8h', cpu: 5, mem: 15, lat: 1 },
];

const Monitoring = () => {
  return (
    <div className="space-y-6 pb-20">
      
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-100 flex items-center space-x-2">
          <Monitor className="w-5 h-5 text-blue-400" />
          <span>Device Monitoring & Inventory</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg flex items-center justify-between">
          <div>
            <h3 className="text-slate-400 text-sm font-medium uppercase tracking-wider mb-1">Average CPU</h3>
            <div className="text-3xl font-bold text-slate-100 font-mono">36%</div>
          </div>
          <Cpu className="w-10 h-10 text-slate-700" />
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg flex items-center justify-between">
          <div>
            <h3 className="text-slate-400 text-sm font-medium uppercase tracking-wider mb-1">Average Memory</h3>
            <div className="text-3xl font-bold text-slate-100 font-mono">48%</div>
          </div>
          <HardDrive className="w-10 h-10 text-slate-700" />
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg flex items-center justify-between">
          <div>
            <h3 className="text-slate-400 text-sm font-medium uppercase tracking-wider mb-1">Global Latency</h3>
            <div className="text-3xl font-bold text-slate-100 font-mono">14ms</div>
          </div>
          <Wifi className="w-10 h-10 text-slate-700" />
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-lg">
        <div className="px-5 py-4 border-b border-slate-800 bg-slate-950/50 flex justify-between items-center">
          <h3 className="text-slate-300 font-medium flex items-center space-x-2">
            <Server className="w-4 h-4 text-cyan-400" /> <span>Device Inventory List</span>
          </h3>
          <div className="flex space-x-2">
             <input 
                type="text" 
                placeholder="Filter devices..." 
                className="bg-slate-950 border border-slate-800 rounded px-3 py-1 text-sm text-slate-200 focus:outline-none focus:border-cyan-700 w-64 transition-colors"
              />
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-400">
            <thead className="bg-slate-900 border-b border-slate-800 text-slate-500 uppercase font-medium text-xs">
              <tr>
                <th className="px-5 py-3">Device Name</th>
                <th className="px-5 py-3">IP Address</th>
                <th className="px-5 py-3">Type</th>
                <th className="px-5 py-3">Health</th>
                <th className="px-5 py-3">CPU</th>
                <th className="px-5 py-3">Memory</th>
                <th className="px-5 py-3">Latency</th>
                <th className="px-5 py-3">Uptime</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {devices.map((dev, i) => (
                <tr key={i} className="hover:bg-slate-800/30 transition-colors cursor-pointer group">
                  <td className="px-5 py-4 font-medium text-slate-300 flex items-center space-x-2">
                    <span className={`w-2 h-2 rounded-full ${dev.health < 80 ? 'bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.8)]' : 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.8)]'}`}></span>
                    <span>{dev.name}</span>
                  </td>
                  <td className="px-5 py-4 font-mono text-cyan-400 text-xs">{dev.ip}</td>
                  <td className="px-5 py-4">{dev.type}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center space-x-2">
                      <div className="w-16 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                        <div className={`h-full ${dev.health < 80 ? 'bg-amber-500' : 'bg-green-500'}`} style={{ width: `${dev.health}%` }}></div>
                      </div>
                      <span className="font-mono text-xs">{dev.health}%</span>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span className={`font-mono text-xs ${dev.cpu > 80 ? 'text-red-400 font-bold' : ''}`}>{dev.cpu}%</span>
                  </td>
                  <td className="px-5 py-4">
                    <span className={`font-mono text-xs ${dev.mem > 90 ? 'text-red-400 font-bold' : ''}`}>{dev.mem}%</span>
                  </td>
                  <td className="px-5 py-4">
                    <span className={`font-mono text-xs ${dev.lat > 30 ? 'text-amber-400 font-bold' : ''}`}>{dev.lat}ms</span>
                  </td>
                  <td className="px-5 py-4 text-slate-500 font-mono text-xs">{dev.uptime}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Monitoring;
