import React from 'react';
import { motion } from 'framer-motion';
import { Server, Activity, ShieldAlert, CheckCircle2, AlertTriangle } from 'lucide-react';

export default function ServiceHealth({ statuses }: { statuses: Record<string, string> }) {
  const services = [
    'api-gateway',
    'auth-service',
    'billing-service',
    'inventory-service',
    'checkout-service',
    'analytics-service'
  ];

  const getStatusColor = (service: string) => {
    const status = statuses[service] || 'healthy';
    if (status === 'critical') return 'from-rose-500/20 to-rose-500/5 border-rose-500/50 text-rose-400 shadow-[0_0_15px_rgba(244,63,94,0.3)]';
    if (status === 'warning') return 'from-amber-500/20 to-amber-500/5 border-amber-500/50 text-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.2)]';
    return 'from-emerald-500/10 to-emerald-500/5 border-emerald-500/30 text-emerald-400';
  };

  const getStatusIcon = (service: string) => {
    const status = statuses[service] || 'healthy';
    if (status === 'critical') return <ShieldAlert size={18} />;
    if (status === 'warning') return <AlertTriangle size={18} />;
    return <CheckCircle2 size={18} />;
  };

  return (
    <div className="bg-[var(--color-cyber-card)] rounded-2xl border border-[var(--color-cyber-border)] p-6 mb-6">
      <div className="flex items-center gap-2 mb-6">
        <Activity className="text-cyan-400 w-5 h-5" />
        <h2 className="text-lg font-bold text-slate-200">Service Health Monitor</h2>
        <div className="ml-auto text-xs text-slate-400 font-mono">LIVE</div>
      </div>
      
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {services.map((svc, idx) => (
          <motion.div
            key={svc}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1 }}
            className={`p-4 rounded-xl border bg-gradient-to-br flex flex-col items-center text-center transition-all duration-500 ${getStatusColor(svc)}`}
          >
            <div className="mb-2 p-2 rounded-full bg-slate-900/50 backdrop-blur-sm">
              {getStatusIcon(svc)}
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-1">{svc}</span>
            <span className="text-[10px] font-mono tracking-widest opacity-80">
              {(statuses[svc] || 'healthy').toUpperCase()}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
