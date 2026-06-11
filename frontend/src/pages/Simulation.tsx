import { useState } from 'react';
import { Terminal, Play, Pause, RotateCcw, AlertOctagon, Zap, HardDrive, WifiOff, ShieldAlert } from 'lucide-react';

const Simulation = () => {
  const [isRunning, setIsRunning] = useState(true);
  const [scale, setScale] = useState(250);

  const incidents = [
    { title: 'Volumetric DDoS', desc: 'Inject massive UDP flood against Core Routers.', icon: ShieldAlert, color: 'text-red-500', bg: 'bg-red-500/20' },
    { title: 'Latency Spike', desc: 'Simulate BGP route flapping causing high latency.', icon: Zap, color: 'text-amber-500', bg: 'bg-amber-500/20' },
    { title: 'Device Failure', desc: 'Take a distribution switch offline abruptly.', icon: HardDrive, color: 'text-purple-500', bg: 'bg-purple-500/20' },
    { title: 'DNS Outage', desc: 'Simulate local DNS resolution failures.', icon: WifiOff, color: 'text-blue-500', bg: 'bg-blue-500/20' },
  ];

  return (
    <div className="space-y-6 pb-20">
      
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-100 flex items-center space-x-2">
          <Terminal className="w-5 h-5 text-green-500" />
          <span>Network Simulation Engine (War Room)</span>
        </h2>
        <div className="flex items-center space-x-4 bg-slate-900 border border-slate-800 p-2 rounded-lg">
          <button 
            onClick={() => setIsRunning(!isRunning)} 
            className={`p-2 rounded ${isRunning ? 'bg-amber-900/50 text-amber-500' : 'bg-green-900/50 text-green-500'} hover:bg-slate-800 transition-colors`}
          >
            {isRunning ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
          </button>
          <button className="p-2 rounded hover:bg-slate-800 text-slate-400 transition-colors">
            <RotateCcw className="w-5 h-5" />
          </button>
          <div className="w-px h-6 bg-slate-700 mx-2"></div>
          <div className="flex items-center space-x-3 px-2">
            <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Network Scale</span>
            <input 
              type="range" 
              min="50" 
              max="500" 
              value={scale} 
              onChange={(e) => setScale(parseInt(e.target.value))}
              className="w-32 accent-cyan-500"
            />
            <span className="text-sm font-bold text-cyan-400 font-mono w-10">{scale}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {incidents.map((inc, i) => (
          <div key={i} className="bg-slate-900 border border-slate-800 p-5 rounded-xl flex flex-col items-center text-center group hover:border-slate-600 transition-colors cursor-pointer relative overflow-hidden shadow-lg">
            <div className={`absolute top-0 w-full h-1 ${inc.bg} opacity-50`}></div>
            <div className={`w-14 h-14 rounded-full ${inc.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
              <inc.icon className={`w-7 h-7 ${inc.color}`} />
            </div>
            <h3 className="text-slate-200 font-bold mb-2">{inc.title}</h3>
            <p className="text-slate-500 text-sm mb-6 flex-1">{inc.desc}</p>
            <button className="w-full bg-slate-800 hover:bg-slate-700 text-slate-300 py-2 rounded font-medium border border-slate-700 hover:border-slate-500 transition-all text-sm uppercase tracking-wider flex items-center justify-center space-x-2">
              <AlertOctagon className="w-4 h-4" />
              <span>Inject Incident</span>
            </button>
          </div>
        ))}
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg">
        <h3 className="text-slate-300 font-medium mb-4 flex items-center space-x-2">
          <Terminal className="w-4 h-4 text-cyan-400" /> <span>Simulation Logs</span>
        </h3>
        <div className="bg-slate-950 border border-slate-800 rounded p-4 h-64 overflow-y-auto font-mono text-sm space-y-2">
          <div className="text-green-400">[SYSTEM] Simulation engine started. Scale set to {scale} devices.</div>
          <div className="text-slate-400">[SIMULATOR] Generating baseline telemetry traffic...</div>
          <div className="text-slate-400">[SIMULATOR] All agents online and reporting.</div>
          {isRunning && (
            <div className="text-blue-400 animate-pulse">[SIMULATOR] Waiting for manual incident injection...</div>
          )}
        </div>
      </div>

    </div>
  );
};

export default Simulation;
