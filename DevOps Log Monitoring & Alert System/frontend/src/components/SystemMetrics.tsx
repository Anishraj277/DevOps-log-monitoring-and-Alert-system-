import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, HardDrive, Network, Zap } from 'lucide-react';

export default function SystemMetrics({ metrics }: { metrics: any }) {
  const data = metrics || { cpu: 0, ram: 0, disk: 0, network: 0, latency: 0 };

  const getBarColor = (val: number, isLatency: boolean = false) => {
    if (isLatency) return val > 500 ? 'bg-rose-500' : val > 200 ? 'bg-amber-500' : 'bg-cyan-500';
    return val > 85 ? 'bg-rose-500 shadow-[0_0_10px_#f43f5e]' : val > 70 ? 'bg-amber-500 shadow-[0_0_10px_#f59e0b]' : 'bg-purple-500 shadow-[0_0_10px_#a855f7]';
  };

  return (
    <div className="bg-[var(--color-cyber-card)] rounded-2xl border border-[var(--color-cyber-border)] p-6 mb-6">
      <div className="flex items-center gap-2 mb-6">
        <Zap className="text-purple-400 w-5 h-5" />
        <h2 className="text-lg font-bold text-slate-200">System Resources</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {/* CPU */}
        <div>
          <div className="flex justify-between items-end mb-2">
            <span className="text-sm font-semibold text-slate-400 flex items-center gap-1"><Cpu size={14} /> CPU Usage</span>
            <span className="text-lg font-mono text-slate-200">{data.cpu}%</span>
          </div>
          <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
            <motion.div 
              className={`h-full rounded-full transition-all duration-1000 ${getBarColor(data.cpu)}`}
              animate={{ width: `${data.cpu}%` }}
            />
          </div>
        </div>

        {/* RAM */}
        <div>
          <div className="flex justify-between items-end mb-2">
            <span className="text-sm font-semibold text-slate-400 flex items-center gap-1"><HardDrive size={14} /> Memory</span>
            <span className="text-lg font-mono text-slate-200">{data.ram}%</span>
          </div>
          <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
            <motion.div 
              className={`h-full rounded-full transition-all duration-1000 ${getBarColor(data.ram)}`}
              animate={{ width: `${data.ram}%` }}
            />
          </div>
        </div>

        {/* Disk */}
        <div>
          <div className="flex justify-between items-end mb-2">
            <span className="text-sm font-semibold text-slate-400 flex items-center gap-1"><HardDrive size={14} /> Disk I/O</span>
            <span className="text-lg font-mono text-slate-200">{data.disk}%</span>
          </div>
          <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
            <motion.div 
              className={`h-full rounded-full transition-all duration-1000 ${getBarColor(data.disk)}`}
              animate={{ width: `${data.disk}%` }}
            />
          </div>
        </div>

        {/* Network / Latency */}
        <div>
          <div className="flex justify-between items-end mb-2">
            <span className="text-sm font-semibold text-slate-400 flex items-center gap-1"><Network size={14} /> Latency</span>
            <span className="text-lg font-mono text-slate-200">{data.latency}ms</span>
          </div>
          <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
            <motion.div 
              className={`h-full rounded-full transition-all duration-1000 ${getBarColor(data.latency, true)}`}
              animate={{ width: `${Math.min((data.latency / 100) * 100, 100)}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
