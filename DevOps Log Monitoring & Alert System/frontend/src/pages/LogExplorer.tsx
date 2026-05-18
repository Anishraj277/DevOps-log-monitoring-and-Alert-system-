import React, { useState, useEffect } from 'react';
import { Terminal, Search, Filter, RefreshCw, Download } from 'lucide-react';
import { motion } from 'framer-motion';
import api from '../api';

export default function LogExplorer() {
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [level, setLevel] = useState('');
  const [service, setService] = useState('');
  const [services, setServices] = useState<string[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchLogs = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: '50',
        ...(search && { search }),
        ...(level && { level }),
        ...(service && { service })
      });
      const res = await api.get(`/logs?${params.toString()}`);
      setLogs(res.data.logs);
      setTotalPages(res.data.totalPages);
    } catch (err) {
      console.error('Failed to fetch logs', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchServices = async () => {
    try {
      const res = await api.get('/logs/services');
      setServices(res.data.services);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  useEffect(() => {
    fetchLogs();
    const interval = setInterval(fetchLogs, 10000); // Auto refresh every 10s
    return () => clearInterval(interval);
  }, [page, search, level, service]);

  const getLevelStyle = (lvl: string) => {
    switch(lvl) {
      case 'ERROR': return 'bg-pink-500/20 text-pink-400 border-pink-500/30';
      case 'WARN': return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
      case 'INFO': return 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30';
      default: return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
    }
  };

  const handleExport = async () => {
    try {
      const params = new URLSearchParams({
        format: 'csv',
        ...(search && { search }),
        ...(level && { level }),
        ...(service && { service })
      });
      window.open(`http://localhost:4000/api/logs/export?${params.toString()}&token=${localStorage.getItem('token')}`, '_blank');
    } catch (err) {
      console.error('Export failed', err);
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col h-[calc(100vh-8rem)]">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <Terminal className="text-purple-400" /> Log Explorer
          </h1>
          <p className="text-sm text-slate-400 mt-1">Search, filter, and analyze system logs in real-time.</p>
        </div>
        <div className="flex gap-3">
          <button onClick={handleExport} className="px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm font-semibold hover:bg-slate-700 transition-colors flex items-center gap-2">
            <Download size={16} /> Export CSV
          </button>
          <button onClick={fetchLogs} className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-lg text-sm font-semibold transition-colors flex items-center gap-2 shadow-[0_0_15px_rgba(139,92,246,0.3)]">
            <RefreshCw size={16} className={loading ? 'animate-spin' : ''} /> Refresh
          </button>
        </div>
      </div>

      <div className="bg-[var(--color-cyber-card)] border border-[var(--color-cyber-border)] rounded-2xl p-4 mb-6 flex flex-wrap gap-4 items-center shadow-lg">
        <div className="relative flex-1 min-w-[250px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input 
            type="text" 
            placeholder="Search log messages..." 
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            className="w-full bg-slate-900/50 border border-slate-700/50 rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-purple-500 transition-all"
          />
        </div>
        <div className="flex items-center gap-2 border border-slate-700/50 rounded-lg bg-slate-900/50 px-3 py-1.5">
          <Filter size={16} className="text-slate-500" />
          <select value={level} onChange={(e) => { setLevel(e.target.value); setPage(1); }} className="bg-transparent text-sm focus:outline-none text-slate-300">
            <option value="">All Severities</option>
            <option value="ERROR">ERROR</option>
            <option value="WARN">WARN</option>
            <option value="INFO">INFO</option>
            <option value="DEBUG">DEBUG</option>
          </select>
        </div>
        <div className="flex items-center gap-2 border border-slate-700/50 rounded-lg bg-slate-900/50 px-3 py-1.5">
          <Filter size={16} className="text-slate-500" />
          <select value={service} onChange={(e) => { setService(e.target.value); setPage(1); }} className="bg-transparent text-sm focus:outline-none text-slate-300">
            <option value="">All Services</option>
            {services.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>

      <div className="flex-1 bg-[var(--color-cyber-card)] border border-[var(--color-cyber-border)] rounded-2xl overflow-hidden flex flex-col shadow-lg">
        <div className="overflow-auto flex-1">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-slate-900/80 sticky top-0 z-10 backdrop-blur-sm">
              <tr>
                <th className="px-6 py-3 font-semibold text-slate-400">Timestamp</th>
                <th className="px-6 py-3 font-semibold text-slate-400">Level</th>
                <th className="px-6 py-3 font-semibold text-slate-400">Service</th>
                <th className="px-6 py-3 font-semibold text-slate-400">Message</th>
                <th className="px-6 py-3 font-semibold text-slate-400">Trace ID</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {logs.map((log) => (
                <tr key={log._id} className="hover:bg-white/5 transition-colors">
                  <td className="px-6 py-3 text-slate-400 font-mono text-xs">{new Date(log.createdAt || log.timestamp || Date.now()).toLocaleString()}</td>
                  <td className="px-6 py-3">
                    <span className={`px-2 py-1 rounded border text-[10px] font-bold ${getLevelStyle(log.level)}`}>
                      {log.level}
                    </span>
                  </td>
                  <td className="px-6 py-3 text-purple-300">{log.service}</td>
                  <td className="px-6 py-3 text-slate-200 truncate max-w-md">{log.message}</td>
                  <td className="px-6 py-3 text-slate-500 font-mono text-xs">{log.traceId || '-'}</td>
                </tr>
              ))}
              {logs.length === 0 && !loading && (
                <tr>
                  <td colSpan={5} className="px-6 py-10 text-center text-slate-500">No logs found matching your filters.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        {/* Pagination */}
        <div className="p-4 border-t border-[var(--color-cyber-border)] bg-slate-900/50 flex justify-between items-center">
          <span className="text-sm text-slate-400">Page {page} of {totalPages || 1}</span>
          <div className="flex gap-2">
            <button disabled={page === 1} onClick={() => setPage(p => p - 1)} className="px-3 py-1 bg-slate-800 rounded hover:bg-slate-700 disabled:opacity-50 text-sm">Prev</button>
            <button disabled={page >= totalPages} onClick={() => setPage(p => p + 1)} className="px-3 py-1 bg-slate-800 rounded hover:bg-slate-700 disabled:opacity-50 text-sm">Next</button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
