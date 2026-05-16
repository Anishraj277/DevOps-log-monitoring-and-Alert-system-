import React from 'react';
import { Activity, LayoutDashboard, Terminal, AlertTriangle, ShieldAlert, Settings as SettingsIcon, LogOut, Bell } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';

export default function Sidebar() {
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login';
  };

  const navItems = [
    { path: '/', icon: <Activity size={20} />, label: 'Dashboard' },
    { path: '/security', icon: <ShieldAlert size={20} />, label: 'Security SOC' },
    { path: '/terminal', icon: <Terminal size={20} />, label: 'Live Console' },
    { path: '/logs', icon: <Terminal size={20} />, label: 'Log Explorer' },
    { path: '/alerts', icon: <Bell size={20} />, label: 'Alerts' },
    { path: '/incidents', icon: <AlertTriangle size={20} />, label: 'Incidents' },
    { path: '/settings', icon: <SettingsIcon size={20} />, label: 'Settings' },
  ];

  return (
    <div className="w-64 h-screen border-r border-[var(--color-cyber-border)] bg-[var(--color-cyber-bg)] flex flex-col relative z-20">
      <div className="p-6 flex items-center gap-3 border-b border-[var(--color-cyber-border)]">
        <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center relative">
          <Activity className="w-5 h-5 text-cyan-400" />
          <div className="absolute top-0 right-0 w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
        </div>
        <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">ObserveOps</span>
      </div>

      <div className="p-4 flex-1">
        <div className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4 mt-2 px-2">Navigation</div>
        <ul className="space-y-2">
          {navItems.map((item, idx) => {
            const isActive = location.pathname === item.path;
            return (
              <li key={idx}>
                <Link to={item.path} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${isActive ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20' : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'}`}>
                  {item.icon}
                  <span className="font-medium text-sm">{item.label}</span>
                  {isActive && (
                    <motion.div layoutId="activeNav" className="ml-auto w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#06b6d4]" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="p-4 border-t border-[var(--color-cyber-border)]">
        <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-all group">
          <LogOut size={20} className="group-hover:-translate-x-1 transition-transform" />
          <span className="font-medium text-sm">Terminate Session</span>
        </button>
      </div>
    </div>
  );
}
