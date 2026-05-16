import React, { useEffect } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';
import { Activity, AlertTriangle, ShieldAlert, CheckCircle2 } from 'lucide-react';

const AnimatedNumber = ({ value }: { value: number }) => {
  const spring = useSpring(0, { mass: 1, stiffness: 50, damping: 20 });
  const display = useTransform(spring, (current) => Math.round(current).toLocaleString());

  useEffect(() => {
    spring.set(value);
  }, [spring, value]);

  return <motion.span>{display}</motion.span>;
};

export default function MetricsCards({ stats }: { stats: any }) {
  const cards = [
    { label: 'Total Events', value: stats.total || 0, icon: <Activity />, color: 'from-purple-500/20 to-cyan-500/20 text-purple-400 border-purple-500/30', glow: 'shadow-[0_0_20px_rgba(139,92,246,0.15)]' },
    { label: 'Errors', value: stats.errors || 0, icon: <ShieldAlert />, color: 'from-rose-500/20 to-pink-500/20 text-rose-400 border-rose-500/30', glow: 'shadow-[0_0_20px_rgba(244,63,94,0.15)]' },
    { label: 'Warnings', value: stats.warnings || 0, icon: <AlertTriangle />, color: 'from-amber-500/20 to-orange-500/20 text-amber-400 border-amber-500/30', glow: 'shadow-[0_0_20px_rgba(245,158,11,0.15)]' },
    { label: 'Healthy', value: stats.info || 0, icon: <CheckCircle2 />, color: 'from-emerald-500/20 to-teal-500/20 text-emerald-400 border-emerald-500/30', glow: 'shadow-[0_0_20px_rgba(16,185,129,0.15)]' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
      {cards.map((card, idx) => (
        <motion.div
          key={idx}
          whileHover={{ scale: 1.02, y: -5 }}
          className={`bg-gradient-to-br border rounded-2xl p-6 flex flex-col justify-between ${card.color} ${card.glow} backdrop-blur-md`}
        >
          <div className="flex justify-between items-start mb-4">
            <span className="font-semibold uppercase tracking-wider text-sm opacity-80">{card.label}</span>
            <div className="opacity-80">{card.icon}</div>
          </div>
          <div className="text-4xl font-bold font-mono tracking-tight">
            <AnimatedNumber value={card.value} />
          </div>
        </motion.div>
      ))}
    </div>
  );
}
