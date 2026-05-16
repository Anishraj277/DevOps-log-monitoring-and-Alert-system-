import React, { useState } from 'react';
import { Settings as SettingsIcon, Bell, Shield, Database, Save, Activity, Plus } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Settings() {
  const [saving, setSaving] = useState(false);

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => setSaving(false), 1000);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col max-w-4xl mx-auto pb-20">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <SettingsIcon className="text-cyan-400" /> System Settings
          </h1>
          <p className="text-sm text-slate-400 mt-1">Configure your ObserveOps observability platform preferences.</p>
        </div>
        <button 
          onClick={handleSave}
          disabled={saving}
          className="px-6 py-2 bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 text-white rounded-lg text-sm font-bold transition-all flex items-center gap-2 shadow-[0_0_15px_rgba(6,182,212,0.4)] disabled:opacity-50"
        >
          <Save size={16} /> {saving ? 'Saving...' : 'Save Configuration'}
        </button>
      </div>

      <div className="space-y-6">
        {/* Alerts Configuration */}
        <div className="bg-[var(--color-cyber-card)] border border-[var(--color-cyber-border)] rounded-2xl p-6 shadow-lg">
          <div className="flex items-center gap-3 mb-6 border-b border-slate-800 pb-4">
            <div className="p-2 bg-pink-500/20 text-pink-400 rounded-lg"><Bell size={20} /></div>
            <h2 className="text-lg font-bold text-slate-200">Alert Thresholds</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Error Rate Threshold (Errors/min)</label>
              <input type="number" defaultValue={50} className="w-full bg-slate-900/50 border border-slate-700/50 rounded-lg py-2 px-4 text-sm text-slate-200 focus:outline-none focus:border-pink-500 transition-all" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">CPU Warning Level (%)</label>
              <input type="number" defaultValue={85} className="w-full bg-slate-900/50 border border-slate-700/50 rounded-lg py-2 px-4 text-sm text-slate-200 focus:outline-none focus:border-amber-500 transition-all" />
            </div>
            <div className="md:col-span-2">
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-slate-700 text-purple-600 focus:ring-purple-500 bg-slate-900" />
                <span className="text-sm text-slate-300">Enable Sound Alerts for Critical Events</span>
              </label>
            </div>
          </div>
        </div>

        {/* Data Retention */}
        <div className="bg-[var(--color-cyber-card)] border border-[var(--color-cyber-border)] rounded-2xl p-6 shadow-lg">
          <div className="flex items-center gap-3 mb-6 border-b border-slate-800 pb-4">
            <div className="p-2 bg-cyan-500/20 text-cyan-400 rounded-lg"><Database size={20} /></div>
            <h2 className="text-lg font-bold text-slate-200">Data Retention & Storage</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Log Retention Period (Days)</label>
              <select className="w-full bg-slate-900/50 border border-slate-700/50 rounded-lg py-2 px-4 text-sm text-slate-200 focus:outline-none focus:border-cyan-500 transition-all">
                <option value="7">7 Days</option>
                <option value="14">14 Days</option>
                <option value="30">30 Days</option>
                <option value="90">90 Days</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Auto-Archive Logs To Cold Storage</label>
              <select className="w-full bg-slate-900/50 border border-slate-700/50 rounded-lg py-2 px-4 text-sm text-slate-200 focus:outline-none focus:border-cyan-500 transition-all">
                <option value="enabled">Enabled (S3)</option>
                <option value="disabled">Disabled</option>
              </select>
            </div>
          </div>
        </div>

        {/* Security */}
        <div className="bg-[var(--color-cyber-card)] border border-[var(--color-cyber-border)] rounded-2xl p-6 shadow-lg">
          <div className="flex items-center gap-3 mb-6 border-b border-slate-800 pb-4">
            <div className="p-2 bg-purple-500/20 text-purple-400 rounded-lg"><Shield size={20} /></div>
            <h2 className="text-lg font-bold text-slate-200">Access & Security</h2>
          </div>
          
          <div className="space-y-4">
            <p className="text-sm text-slate-400 mb-4">Manage API keys for external service integration (Log ingestion).</p>
            <div className="flex items-center justify-between p-4 bg-slate-900/50 border border-slate-700/50 rounded-lg">
              <div>
                <div className="text-sm font-semibold text-slate-200">Production Ingestion Key</div>
                <div className="text-xs text-slate-500 font-mono mt-1">obs_live_8f92a3b1c4e5...</div>
              </div>
              <button className="text-xs px-3 py-1.5 border border-purple-500/50 text-purple-400 rounded hover:bg-purple-500/10 transition-colors">Regenerate</button>
            </div>
          </div>
        </div>

        {/* Custom Alert Rules Engine */}
        <div className="bg-[var(--color-cyber-card)] border border-[var(--color-cyber-border)] rounded-2xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-6 border-b border-slate-800 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-rose-500/20 text-rose-400 rounded-lg"><Activity size={20} /></div>
              <h2 className="text-lg font-bold text-slate-200">Custom Alert Rules Engine</h2>
            </div>
            <button className="flex items-center gap-1 text-xs text-rose-400 hover:text-rose-300 bg-rose-500/10 px-3 py-1.5 rounded border border-rose-500/30 transition-colors">
              <Plus size={14} /> Create Rule
            </button>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-4 bg-slate-900/50 border border-slate-700/50 rounded-lg">
              <div className="flex items-center gap-4">
                <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-slate-700 text-rose-500 focus:ring-rose-500 bg-slate-900" />
                <span className="text-sm font-mono text-slate-200">IF <span className="text-rose-400">CPU Usage</span> {'>'} <span className="text-amber-400">85%</span> FOR <span className="text-cyan-400">5m</span></span>
              </div>
              <span className="text-xs text-rose-500 bg-rose-500/10 px-2 py-1 rounded border border-rose-500/20">CRITICAL</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-slate-900/50 border border-slate-700/50 rounded-lg">
              <div className="flex items-center gap-4">
                <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-slate-700 text-amber-500 focus:ring-amber-500 bg-slate-900" />
                <span className="text-sm font-mono text-slate-200">IF <span className="text-rose-400">Error Count</span> {'>'} <span className="text-amber-400">10</span> IN <span className="text-cyan-400">1m</span></span>
              </div>
              <span className="text-xs text-amber-500 bg-amber-500/10 px-2 py-1 rounded border border-amber-500/20">HIGH</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-slate-900/50 border border-slate-700/50 rounded-lg">
              <div className="flex items-center gap-4">
                <input type="checkbox" className="w-4 h-4 rounded border-slate-700 text-cyan-500 focus:ring-cyan-500 bg-slate-900" />
                <span className="text-sm font-mono text-slate-500">IF <span className="text-rose-400/50">API Latency</span> {'>'} <span className="text-amber-400/50">300ms</span> FOR <span className="text-cyan-400/50">2m</span></span>
              </div>
              <span className="text-xs text-slate-500 bg-slate-800 px-2 py-1 rounded border border-slate-700">DISABLED</span>
            </div>
          </div>
        </div>

        {/* System Audit Log */}
        <div className="bg-[var(--color-cyber-card)] border border-[var(--color-cyber-border)] rounded-2xl p-6 shadow-lg">
          <div className="flex items-center gap-3 mb-6 border-b border-slate-800 pb-4">
            <div className="p-2 bg-emerald-500/20 text-emerald-400 rounded-lg"><Shield size={20} /></div>
            <h2 className="text-lg font-bold text-slate-200">System Audit Log</h2>
          </div>
          <div className="space-y-4 font-mono text-xs text-slate-400 bg-slate-900 border border-slate-800 rounded-xl p-4 h-48 overflow-y-auto shadow-inner">
            <div className="flex gap-4">
              <span className="text-slate-500 shrink-0">[{new Date().toISOString().substring(0, 16).replace('T', ' ')}]</span>
              <span className="text-emerald-400">admin@example.com</span>
              <span className="text-slate-300">modified Alert Thresholds Configuration.</span>
            </div>
            <div className="flex gap-4">
              <span className="text-slate-500 shrink-0">[2026-05-11 00:05]</span>
              <span className="text-cyan-400">system-agent</span>
              <span className="text-slate-300">resolved incident INC-A1B2C3D4.</span>
            </div>
            <div className="flex gap-4">
              <span className="text-slate-500 shrink-0">[2026-05-10 23:59]</span>
              <span className="text-emerald-400">admin@example.com</span>
              <span className="text-slate-300">logged in successfully from 192.168.1.5.</span>
            </div>
            <div className="flex gap-4">
              <span className="text-slate-500 shrink-0">[2026-05-10 21:14]</span>
              <span className="text-emerald-400">admin@example.com</span>
              <span className="text-slate-300">triggered simulated DDoS attack on api-gateway.</span>
            </div>
            <div className="flex gap-4">
              <span className="text-slate-500 shrink-0">[2026-05-10 18:30]</span>
              <span className="text-rose-400">security-daemon</span>
              <span className="text-slate-300">blocked IP range 10.4.x.x due to sustained brute force.</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
