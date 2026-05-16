import React, { useState, useEffect } from 'react';
import { AlertTriangle, BellRing, CheckCircle2, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../api';

export default function Alerts() {
  const [alerts, setAlerts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchAlerts = async () => {
    setLoading(true);
    try {
      const res = await api.get('/alerts');
      setAlerts(res.data.data || res.data);
    } catch (err) {
      console.error('Failed to fetch alerts', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAlerts();
    const interval = setInterval(fetchAlerts, 15000);
    return () => clearInterval(interval);
  }, []);

  const resolveAlert = async (id: string) => {
    try {
      await api.patch(`/alerts/${id}`, { status: 'RESOLVED' });
      fetchAlerts();
    } catch (err) {
      console.error('Failed to resolve alert', err);
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col h-[calc(100vh-8rem)]">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <AlertTriangle className="text-pink-400" /> Alerts System
          </h1>
          <p className="text-sm text-slate-400 mt-1">Manage and resolve system-generated alerts.</p>
        </div>
        <button onClick={fetchAlerts} className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-lg text-sm font-semibold transition-colors flex items-center gap-2 shadow-[0_0_15px_rgba(139,92,246,0.3)]">
          <RefreshCw size={16} className={loading ? 'animate-spin' : ''} /> Refresh
        </button>
      </div>

      <div className="flex-1 overflow-auto space-y-4 pr-2">
        <AnimatePresence>
          {alerts.map((alert) => (
            <motion.div 
              key={alert._id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className={`bg-[var(--color-cyber-card)] border rounded-2xl p-6 flex items-start gap-4 shadow-lg ${alert.status === 'ACTIVE' ? 'border-pink-500/30' : 'border-slate-700/50 opacity-60'}`}
            >
              <div className={`p-3 rounded-xl ${alert.status === 'ACTIVE' ? 'bg-pink-500/20 text-pink-400 shadow-[0_0_15px_rgba(217,70,239,0.3)]' : 'bg-slate-800 text-slate-500'}`}>
                {alert.status === 'ACTIVE' ? <BellRing size={24} /> : <CheckCircle2 size={24} />}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-bold text-slate-200">{alert.message}</h3>
                  <span className="text-xs font-mono text-slate-500">{new Date(alert.createdAt).toLocaleString()}</span>
                </div>
                <div className="flex gap-4 text-sm">
                  <span className="text-purple-400 font-semibold">Type: {alert.type}</span>
                  <span className="text-slate-400">Service: {alert.service || 'Global'}</span>
                  <span className={`font-bold ${alert.severity === 'CRITICAL' ? 'text-rose-500' : 'text-amber-500'}`}>Severity: {alert.severity}</span>
                </div>
              </div>
              {alert.status === 'ACTIVE' && (
                <button 
                  onClick={() => resolveAlert(alert._id)}
                  className="px-4 py-2 bg-pink-500/10 hover:bg-pink-500/20 border border-pink-500/30 text-pink-400 rounded-lg text-sm font-semibold transition-colors"
                >
                  Resolve
                </button>
              )}
            </motion.div>
          ))}
          {alerts.length === 0 && !loading && (
            <div className="text-center py-20 bg-[var(--color-cyber-card)] border border-[var(--color-cyber-border)] rounded-2xl">
              <CheckCircle2 size={48} className="mx-auto text-cyan-400 mb-4 opacity-50" />
              <h3 className="text-xl font-bold text-slate-300">All Clear</h3>
              <p className="text-slate-500 mt-2">No active alerts at the moment.</p>
            </div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
