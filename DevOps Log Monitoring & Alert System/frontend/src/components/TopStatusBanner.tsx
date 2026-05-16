import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, AlertTriangle, ShieldAlert } from 'lucide-react';

export default function TopStatusBanner({ status, message }: { status: 'healthy' | 'warning' | 'critical', message?: string }) {
  
  const getConfig = () => {
    switch (status) {
      case 'critical':
        return {
          bg: 'bg-rose-500/20 border-rose-500/50',
          text: 'text-rose-400',
          icon: <ShieldAlert size={20} className="text-rose-500" />,
          msg: message || 'Critical Incident Active - Investigation Underway'
        };
      case 'warning':
        return {
          bg: 'bg-amber-500/20 border-amber-500/50',
          text: 'text-amber-400',
          icon: <AlertTriangle size={20} className="text-amber-500" />,
          msg: message || 'Performance Degradation Detected'
        };
      default:
        return {
          bg: 'bg-emerald-500/10 border-emerald-500/30',
          text: 'text-emerald-400',
          icon: <CheckCircle2 size={20} className="text-emerald-500" />,
          msg: message || 'All Systems Operational'
        };
    }
  };

  const config = getConfig();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={status}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className={`w-full py-3 px-6 border-b flex items-center justify-center gap-3 shadow-lg ${config.bg} backdrop-blur-md relative z-40`}
      >
        {config.icon}
        <span className={`font-bold tracking-wide uppercase text-sm ${config.text}`}>
          {config.msg}
        </span>
        {status === 'critical' && (
          <motion.div 
            className="absolute right-6 w-3 h-3 rounded-full bg-rose-500"
            animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
            transition={{ repeat: Infinity, duration: 1 }}
          />
        )}
      </motion.div>
    </AnimatePresence>
  );
}
