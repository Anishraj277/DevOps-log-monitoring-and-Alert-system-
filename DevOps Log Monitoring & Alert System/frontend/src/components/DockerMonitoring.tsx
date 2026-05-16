import React, { useState, useEffect } from 'react';
import { Box, Play, Square, RotateCcw } from 'lucide-react';
import { motion } from 'framer-motion';
import api from '../api';
import { useWebSocket } from '../context/WebSocketContext';

export default function DockerMonitoring() {
  const [containers, setContainers] = useState<any[]>([]);
  const [loadingAction, setLoadingAction] = useState<string | null>(null);
  const { client, connected } = useWebSocket();

  useEffect(() => {
    if (!client || !connected) return;

    const sub = client.subscribe('/topic/metrics/docker', (msg) => {
      setContainers(JSON.parse(msg.body));
    });

    return () => sub.unsubscribe();
  }, [client, connected]);

  const handleAction = async (id: string, action: string) => {
    setLoadingAction(id);
    try {
      await api.post(`/docker/${id}/${action}`);
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingAction(null);
    }
  };

  return (
    <div className="bg-[var(--color-cyber-card)] rounded-2xl border border-[var(--color-cyber-border)] p-6 h-full flex flex-col shadow-[0_0_20px_rgba(6,182,212,0.05)]">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Box className="text-cyan-400 w-5 h-5" />
          <h2 className="text-lg font-bold text-slate-200">Container Fleet</h2>
        </div>
        <span className="text-xs text-slate-500 font-mono bg-slate-800/50 px-2 py-1 rounded">LIVE DOCKER API</span>
      </div>

      <div className="flex-1 overflow-y-auto pr-2 space-y-3">
        {containers.length === 0 ? (
          <div className="text-slate-500 text-sm text-center py-8">No containers found or Docker engine offline.</div>
        ) : containers.map((container, idx) => (
          <motion.div 
            key={container.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: Math.min(idx * 0.05, 0.5) }}
            className="p-3 rounded-xl bg-slate-900/50 border border-slate-800 flex items-center justify-between group"
          >
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className={`w-2 h-2 rounded-full ${container.state === 'running' ? 'bg-cyan-400 shadow-[0_0_8px_#22d3ee]' : 'bg-rose-500'}`} />
                <span className="text-sm font-bold text-slate-200">{container.name}</span>
              </div>
              <div className="flex items-center gap-4 text-xs font-mono text-slate-500">
                <span>CPU: {container.cpu}%</span>
                <span>RAM: {container.memory}MB</span>
                <span>Restarts: {container.restarts}</span>
              </div>
            </div>
            
            <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              {container.state === 'running' ? (
                <button disabled={loadingAction === container.id} onClick={() => handleAction(container.id, 'stop')} className="p-1.5 rounded bg-slate-800 hover:bg-rose-900/50 hover:text-rose-400 text-slate-400 transition-colors"><Square size={14} /></button>
              ) : (
                <button disabled={loadingAction === container.id} onClick={() => handleAction(container.id, 'start')} className="p-1.5 rounded bg-slate-800 hover:bg-emerald-900/50 hover:text-emerald-400 text-slate-400 transition-colors"><Play size={14} /></button>
              )}
              <button disabled={loadingAction === container.id} onClick={() => handleAction(container.id, 'restart')} className="p-1.5 rounded bg-slate-800 hover:bg-cyan-900/50 hover:text-cyan-400 text-slate-400 transition-colors"><RotateCcw size={14} /></button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
