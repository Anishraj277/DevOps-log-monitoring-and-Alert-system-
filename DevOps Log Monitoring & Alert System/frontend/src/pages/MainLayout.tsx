import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import AIAssistant from '../components/AIAssistant';
import NotificationCenter from '../components/NotificationCenter';
import { Search } from 'lucide-react';

export default function MainLayout() {
  return (
    <div className="flex h-screen overflow-hidden bg-[var(--color-cyber-bg)]">
      <Sidebar />
      <div className="flex-1 overflow-y-auto relative z-10">
        {/* Top Navbar */}
        <div className="h-16 border-b border-[var(--color-cyber-border)] bg-[var(--color-cyber-bg)]/80 backdrop-blur-md sticky top-0 z-30 px-8 flex items-center justify-between">
          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input 
              type="text" 
              placeholder="Search logs, incidents, or services..." 
              className="w-full bg-slate-900/50 border border-slate-700/50 rounded-lg py-2 pl-10 pr-4 text-sm text-slate-200 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
            />
          </div>
          <div className="flex items-center gap-4">
            <NotificationCenter />
            <div className="flex items-center gap-3 pl-4 border-l border-slate-700">
              <div className="text-right">
                <div className="text-sm font-semibold text-slate-200">Admin User</div>
                <div className="text-xs text-purple-400">ADMIN</div>
              </div>
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 flex items-center justify-center font-bold">
                AD
              </div>
            </div>
          </div>
        </div>
        {/* Page Content */}
        <div className="p-8">
          <Outlet />
        </div>
        <AIAssistant />
      </div>
    </div>
  );
}
