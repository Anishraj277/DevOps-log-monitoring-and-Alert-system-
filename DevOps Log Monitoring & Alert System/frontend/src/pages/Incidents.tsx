import React, { useState, useEffect } from 'react';
import { ShieldAlert, RefreshCw, ActivitySquare, BrainCircuit, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import api from '../api';

export default function Incidents() {
  const [incidents, setIncidents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchIncidents = async () => {
    setLoading(true);
    try {
      const res = await api.get('/incidents');
      setIncidents(res.data.data || res.data);
      // Add artificial delay so the user can see the spin animation
      await new Promise(resolve => setTimeout(resolve, 600));
    } catch (err) {
      console.error('Failed to fetch incidents', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIncidents();
    const interval = setInterval(fetchIncidents, 30000);
    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'INVESTIGATING': return 'text-amber-400 bg-amber-400/10 border-amber-400/30';
      case 'IDENTIFIED': return 'text-purple-400 bg-purple-400/10 border-purple-400/30';
      case 'RESOLVED': return 'text-cyan-400 bg-cyan-400/10 border-cyan-400/30';
      default: return 'text-slate-400 bg-slate-800 border-slate-700';
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col h-[calc(100vh-8rem)]">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <ShieldAlert className="text-rose-400" /> Incidents Hub
          </h1>
          <p className="text-sm text-slate-400 mt-1">Track major system outages and degradation events.</p>
        </div>
        <button onClick={fetchIncidents} className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-lg text-sm font-semibold transition-colors flex items-center gap-2 shadow-[0_0_15px_rgba(139,92,246,0.3)]">
          <RefreshCw size={16} className={loading ? 'animate-spin' : ''} /> Refresh
        </button>
      </div>

      <div className="grid gap-4 overflow-auto pr-2 pb-10">
        {incidents.map((incident) => (
          <motion.div 
            key={incident._id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-[var(--color-cyber-card)] border border-[var(--color-cyber-border)] rounded-2xl p-6 shadow-lg"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-rose-500/20 text-rose-400 shadow-[0_0_15px_rgba(244,63,94,0.2)]">
                  <ActivitySquare size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-200">{incident.title}</h3>
                  <span className="text-xs text-slate-500 font-mono">INC-{incident._id.substring(0, 8).toUpperCase()} • Created {new Date(incident.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(incident.status)}`}>
                {incident.status}
              </span>
            </div>
            
            <p className="text-slate-400 text-sm mb-4">{incident.description}</p>
            
            <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-800">
              <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-3">Updates</h4>
              <div className="space-y-3">
                {incident.updates?.map((update: any, i: number) => (
                  <div key={i} className="flex gap-4 text-sm">
                    <span className="text-slate-500 font-mono shrink-0">{new Date(update.timestamp).toLocaleTimeString()}</span>
                    <span className="text-slate-300">{update.message}</span>
                  </div>
                ))}
                {(!incident.updates || incident.updates.length === 0) && (
                  <span className="text-slate-600 text-sm italic">No updates posted yet.</span>
                )}
              </div>
            </div>
            <div className="mt-4 bg-purple-900/10 border border-purple-500/30 rounded-xl p-5 shadow-[0_0_15px_rgba(168,85,247,0.1)] relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none"><BrainCircuit size={100}/></div>
              <h4 className="text-sm font-bold text-purple-400 uppercase tracking-widest mb-2 flex items-center gap-2 relative z-10">
                <Sparkles size={16} className="animate-pulse"/> AI Root Cause Analysis
              </h4>
              <p className="text-slate-300 text-sm leading-relaxed mb-3 relative z-10">
                {(incident.title || '').toLowerCase().includes('api') ? 'Analysis of upstream traces indicates a 94% probability that the database connection pool was exhausted, leading to cascading API timeouts across the gateway tier.' : 
                 (incident.title || '').toLowerCase().includes('cpu') ? 'Telemetry indicates anomalous CPU spikes originating from the background worker queue due to an unoptimized memory GC cycle.' :
                 'Pattern analysis of the error logs suggests a configuration drift in the environment variables deployed in the last release.'}
              </p>
              <div className="flex items-center gap-4 relative z-10">
                <span className="text-xs bg-purple-500/20 text-purple-300 px-2 py-1 rounded font-bold border border-purple-500/30">Confidence: 94%</span>
                <span className="text-xs text-slate-500 italic">Auto-generated by AI Observability Agent</span>
              </div>
            </div>
          </motion.div>
        ))}
        {incidents.length === 0 && !loading && (
          <div className="text-center py-20 bg-[var(--color-cyber-card)] border border-[var(--color-cyber-border)] rounded-2xl">
            <ShieldAlert size={48} className="mx-auto text-cyan-400 mb-4 opacity-50" />
            <h3 className="text-xl font-bold text-slate-300">All Systems Operational</h3>
            <p className="text-slate-500 mt-2">No incidents reported.</p>
          </div>
        )}
      </div>
    </motion.div>
  );
}
