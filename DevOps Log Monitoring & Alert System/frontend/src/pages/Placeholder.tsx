import React from 'react';
import { Terminal, AlertTriangle, ShieldAlert, Settings } from 'lucide-react';
import { motion } from 'framer-motion';

const icons: Record<string, any> = {
  Terminal,
  AlertTriangle,
  ShieldAlert,
  Settings
};

export default function Placeholder({ title, icon }: { title: string, icon: string }) {
  const Icon = icons[icon];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center h-[70vh] bg-[var(--color-cyber-card)] rounded-3xl border border-[var(--color-cyber-border)] p-10 text-center"
    >
      <div className="w-24 h-24 rounded-full bg-purple-500/10 border border-purple-500/30 flex items-center justify-center mb-6 shadow-[0_0_50px_rgba(139,92,246,0.15)]">
        {Icon && <Icon className="w-12 h-12 text-cyan-400" />}
      </div>
      <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent mb-4">
        {title}
      </h1>
      <p className="text-slate-400 max-w-md">
        This module is currently initializing. Stay tuned as we boot up the remaining systems. For now, head back to the main dashboard to view the live simulation.
      </p>
    </motion.div>
  );
}
