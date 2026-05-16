import React, { useState, useEffect } from 'react';
import { BellRing, Check, ShieldAlert, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../api';
import { useWebSocket } from '../context/WebSocketContext';

export default function NotificationCenter() {
  const [open, setOpen] = useState(false);
  const [alerts, setAlerts] = useState<any[]>([]);
  const [unread, setUnread] = useState(0);
  const { client, connected } = useWebSocket();

  useEffect(() => {
    fetchAlerts();
  }, []);

  useEffect(() => {
    if (!client || !connected) return;

    const sub = client.subscribe('/topic/alerts/new', (msg) => {
      const alert = JSON.parse(msg.body);
      setAlerts(prev => [alert, ...prev].slice(0, 10));
      setUnread(prev => prev + 1);
    });

    return () => sub.unsubscribe();
  }, [client, connected]);

  const fetchAlerts = async () => {
    try {
      const res = await api.get('/alerts');
      const data = res.data.data || res.data;
      setAlerts(data.slice(0, 10));
      setUnread(data.filter((a: any) => a.status === 'ACTIVE').length);
    } catch (err) {
      console.error('Failed to fetch alerts', err);
    }
  };

  const markAllRead = async () => {
    try {
      // In a real app we'd call an API to mark read. 
      // Here we just locally clear the badge.
      setUnread(0);
      setOpen(false);
    } catch (err) {}
  };

  return (
    <div className="relative">
      <button 
        onClick={() => setOpen(!open)}
        className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 hover:text-white transition-colors relative"
      >
        <BellRing className="w-5 h-5" />
        {unread > 0 && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 text-[10px] font-bold text-white rounded-full flex items-center justify-center animate-pulse shadow-[0_0_10px_#f43f5e]">
            {unread}
          </span>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div 
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="absolute right-0 mt-2 w-80 bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden z-50"
          >
            <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/50">
              <h3 className="font-bold text-slate-200">Notifications</h3>
              <button onClick={markAllRead} className="text-xs text-purple-400 hover:text-purple-300 font-semibold flex items-center gap-1">
                <Check size={14} /> Mark all read
              </button>
            </div>
            
            <div className="max-h-96 overflow-y-auto">
              {alerts.length === 0 ? (
                <div className="p-6 text-center text-slate-500 text-sm">No new notifications</div>
              ) : (
                <div className="divide-y divide-slate-800">
                  {alerts.map((alert, i) => (
                    <div key={i} className={`p-4 hover:bg-slate-800/50 transition-colors cursor-pointer ${alert.status === 'ACTIVE' ? 'bg-rose-500/5' : ''}`}>
                      <div className="flex items-start gap-3">
                        <div className={`mt-1 ${alert.severity === 'CRITICAL' ? 'text-rose-500' : 'text-amber-500'}`}>
                          {alert.severity === 'CRITICAL' ? <ShieldAlert size={16} /> : <AlertTriangle size={16} />}
                        </div>
                        <div>
                          <p className={`text-sm ${alert.status === 'ACTIVE' ? 'text-slate-200 font-medium' : 'text-slate-400'}`}>
                            {alert.message}
                          </p>
                          <p className="text-xs text-slate-500 mt-1 font-mono">{new Date(alert.createdAt).toLocaleString()}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
