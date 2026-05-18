import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TerminalSquare } from 'lucide-react';

export default function LiveLogFeed({ logs }: { logs: any[] }) {
  const getLevelStyle = (level: string) => {
    switch(level) {
      case 'ERROR': return 'text-pink-400';
      case 'WARN': return 'text-amber-400';
      case 'INFO': return 'text-cyan-400';
      default: return 'text-purple-400';
    }
  };

  return (
    <div className="bg-[var(--color-cyber-card)] rounded-2xl border border-[var(--color-cyber-border)] p-6 h-[400px] flex flex-col">
      <div className="flex items-center gap-2 mb-4">
        <TerminalSquare className="text-purple-400 w-5 h-5" />
        <h2 className="text-lg font-bold text-slate-200">Live Activity Feed</h2>
        <div className="ml-auto flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
          </span>
          <span className="text-xs text-slate-400 uppercase tracking-widest font-semibold">Live</span>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto pr-2 space-y-1 font-mono text-xs">
        <AnimatePresence initial={false}>
          {logs.map((log) => (
            <motion.div
              key={log._id || log.traceId || Math.random()}
              initial={{ opacity: 0, x: -20, backgroundColor: 'rgba(139, 92, 246, 0.2)' }}
              animate={{ opacity: 1, x: 0, backgroundColor: 'transparent' }}
              transition={{ duration: 0.5 }}
              className="py-1.5 border-b border-white/5 flex gap-3"
            >
              <span className="text-slate-500 shrink-0">{new Date(log.createdAt || log.timestamp || Date.now()).toLocaleTimeString()}</span>
              <span className={`font-bold w-12 shrink-0 ${getLevelStyle(log.level)}`}>{log.level}</span>
              <span className="text-purple-300 w-32 shrink-0 truncate">{log.service}</span>
              <span className="text-slate-300 truncate">{log.message}</span>
            </motion.div>
          ))}
        </AnimatePresence>
        {logs.length === 0 && (
          <div className="text-slate-500 text-center mt-10">No logs yet... Waiting for activity.</div>
        )}
      </div>
    </div>
  );
}
