import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Zap, ServerCrash, Cpu, ShieldX, ActivitySquare } from 'lucide-react';
import api from '../api';

export default function SimulationPanel() {
  const [loading, setLoading] = useState<string | null>(null);

  const simulate = async (type: string, endpoint: string, data: any = {}) => {
    setLoading(type);
    try {
      await api.post(`/simulate/${endpoint}`, data);
    } catch (err) {
      console.error('Simulation failed', err);
    } finally {
      setTimeout(() => setLoading(null), 500); // small delay for visual feedback
    }
  };

  const buttons = [
    { id: 'err', label: 'Gen ERROR', icon: <ServerCrash size={16} />, color: 'bg-pink-500/20 text-pink-400 border-pink-500/30 hover:bg-pink-500/30', action: () => simulate('err', 'log', { type: 'ERROR' }) },
    { id: 'warn', label: 'Gen WARN', icon: <AlertTriangle size={16} />, color: 'bg-amber-500/20 text-amber-400 border-amber-500/30 hover:bg-amber-500/30', action: () => simulate('warn', 'log', { type: 'WARN' }) },
    { id: 'info', label: 'Gen INFO', icon: <CheckCircle size={16} />, color: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30 hover:bg-cyan-500/30', action: () => simulate('info', 'log', { type: 'INFO' }) },
    { id: 'cpu', label: 'Sim High CPU', icon: <Cpu size={16} />, color: 'bg-purple-500/20 text-purple-400 border-purple-500/30 hover:bg-purple-500/30', action: () => simulate('cpu', 'cpu') },
    { id: 'auth', label: 'Sim Failed Login', icon: <ShieldX size={16} />, color: 'bg-rose-500/20 text-rose-400 border-rose-500/30 hover:bg-rose-500/30', action: () => simulate('auth', 'login-failure') },
    { id: 'api', label: 'Sim API Failure', icon: <Zap size={16} />, color: 'bg-red-500/20 text-red-400 border-red-500/30 hover:bg-red-500/30 shadow-[0_0_10px_rgba(239,68,68,0.2)]', action: () => simulate('api', 'api-failure') },
    { id: 'recover', label: 'Recover Service', icon: <ActivitySquare size={16} />, color: 'bg-green-500/20 text-green-400 border-green-500/30 hover:bg-green-500/30', action: () => simulate('recover', 'recover') },
  ];

  return (
    <div className="bg-[var(--color-cyber-card)] rounded-2xl border border-[var(--color-cyber-border)] p-6">
      <div className="flex items-center gap-2 mb-4">
        <Zap className="text-purple-400 w-5 h-5" />
        <h2 className="text-lg font-bold text-slate-200">Simulation Control Panel</h2>
      </div>
      <p className="text-xs text-slate-400 mb-6">Use these controls to inject live events and demonstrate observability capabilities.</p>
      
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {buttons.map((btn) => (
          <button
            key={btn.id}
            onClick={btn.action}
            disabled={loading === btn.id}
            className={`flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border font-semibold text-xs transition-all ${btn.color} ${loading === btn.id ? 'opacity-50 scale-95' : 'hover:scale-[1.02]'}`}
          >
            {btn.icon}
            {btn.label}
          </button>
        ))}
      </div>
    </div>
  );
}

// Needed imports for icons missed in first block
import { AlertTriangle, CheckCircle } from 'lucide-react';
