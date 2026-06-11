import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { Activity, Network, ShieldAlert, ActivitySquare, Terminal, Monitor, Cpu, Search, Bell } from 'lucide-react';
import AICopilot from './AICopilot';

const Layout = () => {
  return (
    <div className="flex h-screen bg-slate-950 text-slate-300 font-sans selection:bg-cyan-900 selection:text-cyan-50">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col">
        <div className="flex items-center space-x-3 p-5 border-b border-slate-800 bg-slate-950/50">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.5)]">
            <Cpu className="w-5 h-5 text-white" />
          </div>
          <span className="text-lg font-bold text-slate-100 tracking-wider">NetSight<span className="text-cyan-500">.ai</span></span>
        </div>
        
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 px-3 mt-4">Operations</div>
          <SidebarLink to="/" icon={<Activity />} label="Dashboard" />
          <SidebarLink to="/topology" icon={<Network />} label="Topology" />
          <SidebarLink to="/monitoring" icon={<Monitor />} label="Monitoring" />
          
          <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 px-3 mt-8">Security</div>
          <SidebarLink to="/security" icon={<ShieldAlert />} label="SOC Center" />
          <SidebarLink to="/packets" icon={<ActivitySquare />} label="Packet Analysis" />
          
          <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 px-3 mt-8">Tools</div>
          <SidebarLink to="/simulation" icon={<Terminal />} label="Simulation" />
        </nav>
      </aside>

      {/* Main Area */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        {/* Topbar */}
        <header className="h-14 bg-slate-900/80 backdrop-blur-md border-b border-slate-800 flex items-center justify-between px-6 z-10 sticky top-0">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input 
                type="text" 
                placeholder="Search devices, IPs, logs..." 
                className="bg-slate-950 border border-slate-800 rounded-full pl-9 pr-4 py-1.5 text-sm text-slate-200 focus:outline-none focus:border-cyan-700 w-64 focus:w-96 transition-all duration-300"
              />
            </div>
          </div>
          <div className="flex items-center space-x-5">
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              <span className="text-xs font-medium text-slate-400">System Online</span>
            </div>
            <button className="relative text-slate-400 hover:text-cyan-400 transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]"></span>
            </button>
            <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center font-bold text-sm text-slate-300">
              A
            </div>
          </div>
        </header>

        {/* Content Outlet */}
        <div className="flex-1 overflow-auto bg-slate-950 p-6">
          <Outlet />
        </div>
      </main>

      {/* Floating AI Copilot */}
      <AICopilot />
    </div>
  );
};

const SidebarLink = ({ to, icon, label }: { to: string, icon: React.ReactNode, label: string }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${
        isActive 
          ? 'bg-cyan-900/30 text-cyan-400 border border-cyan-800/50 shadow-[inset_0_0_12px_rgba(6,182,212,0.1)]' 
          : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
      }`
    }
  >
    <div className="w-5 h-5">{icon}</div>
    <span className="font-medium text-sm">{label}</span>
  </NavLink>
);

export default Layout;
