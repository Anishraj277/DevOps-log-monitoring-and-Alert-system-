import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, Crosshair, Map, Activity, Shield, ServerCrash, Skull } from 'lucide-react';
import api from '../api';
import { useWebSocket } from '../context/WebSocketContext';

export default function SecurityDashboard() {
  const [attacks, setAttacks] = useState<any[]>([]);
  const [isSimulating, setIsSimulating] = useState(false);
  const { client, connected } = useWebSocket();

  useEffect(() => {
    if (!client || !connected) return;

    const sub = client.subscribe('/topic/security/attack', (msg) => {
      setAttacks(prev => [JSON.parse(msg.body), ...prev].slice(0, 10));
    });

    return () => sub.unsubscribe();
  }, [client, connected]);

  const triggerAttack = async (type: string) => {
    try {
      setIsSimulating(true);
      if (type === 'ddos') await api.post('/simulate/attack/ddos');
      if (type === 'sqli') await api.post('/simulate/attack/sqli');
      if (type === 'bruteforce') await api.post('/simulate/login-failure');
    } catch (err) {
      console.error(err);
    } finally {
      setTimeout(() => setIsSimulating(false), 1000);
    }
  };

  return (
    <div className="p-8 pb-24 space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-black text-rose-500 flex items-center gap-3">
            <ShieldAlert size={40} className="animate-pulse" />
            Security Operations Center
          </h1>
          <p className="text-slate-400 mt-2 text-lg">Real-time threat monitoring and attack simulation.</p>
        </div>
        <div className="bg-rose-500/10 border border-rose-500/50 px-6 py-3 rounded-lg flex items-center gap-3 text-rose-400">
          <Activity className="animate-pulse" />
          <span className="font-bold">DEFCON 2</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Threat Map */}
        <div className="lg:col-span-2 bg-slate-900/50 border border-slate-800 rounded-2xl p-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg')] bg-no-repeat bg-center opacity-20 invert" style={{ backgroundSize: '80%' }} />
          
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 text-slate-200">
            <Map className="text-cyan-500" />
            Global Threat Map
          </h2>
          
          <div className="relative h-96 w-full flex items-center justify-center">
            {/* Animated Ping Locations representing attacks */}
            {attacks.length > 0 ? (
              attacks.map((atk, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ scale: 0, opacity: 1 }}
                  animate={{ scale: [0, 2, 4], opacity: [1, 0.5, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute w-8 h-8 bg-rose-500 rounded-full"
                  style={{
                    top: `${Math.floor(Math.random() * 60 + 20)}%`,
                    left: `${Math.floor(Math.random() * 80 + 10)}%`
                  }}
                />
              ))
            ) : (
              <p className="text-slate-500 relative z-10 font-mono">No active threats detected.</p>
            )}
          </div>
        </div>

        {/* Attack Controls */}
        <div className="bg-slate-900/50 border border-rose-500/30 rounded-2xl p-6 flex flex-col shadow-[0_0_30px_rgba(225,29,72,0.1)]">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 text-rose-500">
            <Crosshair />
            Attack Simulation
          </h2>
          
          <div className="space-y-4 flex-1">
            <button 
              disabled={isSimulating}
              onClick={() => triggerAttack('ddos')}
              className="w-full bg-rose-950/40 hover:bg-rose-900/60 border border-rose-500/50 text-rose-300 p-4 rounded-xl flex items-center justify-between group transition-all"
            >
              <div className="flex items-center gap-3">
                <ServerCrash className="group-hover:animate-bounce" />
                <span className="font-bold">Volumetric DDoS</span>
              </div>
              <span className="text-xs bg-rose-500/20 px-2 py-1 rounded border border-rose-500/30">CRITICAL</span>
            </button>

            <button 
              disabled={isSimulating}
              onClick={() => triggerAttack('sqli')}
              className="w-full bg-amber-950/40 hover:bg-amber-900/60 border border-amber-500/50 text-amber-300 p-4 rounded-xl flex items-center justify-between group transition-all"
            >
              <div className="flex items-center gap-3">
                <Skull className="group-hover:animate-pulse" />
                <span className="font-bold">SQL Injection</span>
              </div>
              <span className="text-xs bg-amber-500/20 px-2 py-1 rounded border border-amber-500/30">HIGH</span>
            </button>

            <button 
              disabled={isSimulating}
              onClick={() => triggerAttack('bruteforce')}
              className="w-full bg-purple-950/40 hover:bg-purple-900/60 border border-purple-500/50 text-purple-300 p-4 rounded-xl flex items-center justify-between group transition-all"
            >
              <div className="flex items-center gap-3">
                <Shield className="group-hover:animate-pulse" />
                <span className="font-bold">Brute Force</span>
              </div>
              <span className="text-xs bg-purple-500/20 px-2 py-1 rounded border border-purple-500/30">MEDIUM</span>
            </button>
          </div>
        </div>

      </div>

      {/* Active Threats Log */}
      <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6">
        <h2 className="text-2xl font-bold mb-6 text-slate-200">Active Security Incidents</h2>
        <div className="space-y-3">
          {attacks.length === 0 && <p className="text-slate-500">System secure. No recent attacks.</p>}
          {attacks.map((atk, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-slate-800/50 border-l-4 border-rose-500 p-4 rounded-r-lg flex justify-between items-center"
            >
              <div>
                <h4 className="font-bold text-rose-400">{atk.type} Attack</h4>
                <p className="text-sm text-slate-400">Target: {atk.service} | Source: {atk.source}</p>
              </div>
              <div className="text-rose-500 font-mono text-sm bg-rose-500/10 px-3 py-1 rounded border border-rose-500/20">
                {atk.severity}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

    </div>
  );
}
