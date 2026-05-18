import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertOctagon, CheckCircle } from 'lucide-react';

interface Toast {
  id: string;
  message: string;
  service: string;
  type: string;
  severity?: string;
}

export default function ToastManager({ newAlert }: { newAlert: any }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const intervalRef = useRef<any>(null);

  useEffect(() => {
    if (!newAlert) return;
    
    const toast: Toast = {
      id: newAlert._id || Math.random().toString(),
      message: newAlert.message,
      service: newAlert.service || 'Global System',
      type: newAlert.type
    };

    // Prevent duplicates
    setToasts(prev => {
      if (prev.find(t => t.service === toast.service)) return prev;
      return [toast, ...prev];
    });
  }, [newAlert]);

  useEffect(() => {
    if (toasts.length > 0) {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      
      if (!intervalRef.current) {
        // EAS Tone Pattern (All India Emergency / Cell Broadcast Alert)
        const playSiren = () => {
          if (!audioCtxRef.current) return;
          
          // The classic EAS attention signal uses 853 Hz and 960 Hz simultaneously
          const osc1 = audioCtxRef.current.createOscillator();
          const osc2 = audioCtxRef.current.createOscillator();
          const gain = audioCtxRef.current.createGain();
          
          // Square waves for that harsh, electronic buzzer sound
          osc1.type = 'square';
          osc2.type = 'square';
          
          osc1.frequency.setValueAtTime(853, audioCtxRef.current.currentTime);
          osc2.frequency.setValueAtTime(960, audioCtxRef.current.currentTime);
          
          // Moderate volume so it doesn't completely blow out speakers
          gain.gain.setValueAtTime(0.15, audioCtxRef.current.currentTime);
          
          osc1.connect(gain);
          osc2.connect(gain);
          gain.connect(audioCtxRef.current.destination);
          
          // Play for 1.2 seconds, then cut off
          osc1.start();
          osc2.start();
          osc1.stop(audioCtxRef.current.currentTime + 1.2);
          osc2.stop(audioCtxRef.current.currentTime + 1.2);
        };

        playSiren();
        intervalRef.current = setInterval(playSiren, 1500);
      }
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }
    
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [toasts.length]);

  const resolveAlert = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  if (toasts.length === 0) return null;

  return (
    <div className="fixed inset-0 z-[100] pointer-events-none flex flex-col items-center justify-center gap-6 bg-slate-950/80 backdrop-blur-md transition-all">
      <AnimatePresence>
        {toasts.map(toast => {
          const isCritical = toast.severity === 'CRITICAL' || toast.severity === 'HIGH' || toast.type === 'HIGH_ERROR_RATE' || toast.type === 'RESOURCE_SPIKE';
          const isWarn = toast.severity === 'MEDIUM';
          
          const borderColor = isCritical ? 'border-rose-500 shadow-[0_0_100px_rgba(225,29,72,0.8)]' : isWarn ? 'border-amber-500 shadow-[0_0_100px_rgba(245,158,11,0.8)]' : 'border-cyan-500 shadow-[0_0_100px_rgba(6,182,212,0.8)]';
          const iconBg = isCritical ? 'bg-rose-500/20 text-rose-500 shadow-[0_0_40px_rgba(225,29,72,0.6)]' : isWarn ? 'bg-amber-500/20 text-amber-500 shadow-[0_0_40px_rgba(245,158,11,0.6)]' : 'bg-cyan-500/20 text-cyan-500 shadow-[0_0_40px_rgba(6,182,212,0.6)]';
          const titleColor = isCritical ? 'text-rose-400' : isWarn ? 'text-amber-400' : 'text-cyan-400';
          const btnColor = isCritical ? 'bg-rose-600 hover:bg-rose-500 shadow-[0_0_20px_rgba(225,29,72,0.4)]' : isWarn ? 'bg-amber-600 hover:bg-amber-500 shadow-[0_0_20px_rgba(245,158,11,0.4)]' : 'bg-cyan-600 hover:bg-cyan-500 shadow-[0_0_20px_rgba(6,182,212,0.4)]';
          const titleText = isCritical ? 'CRITICAL INCIDENT' : isWarn ? 'SYSTEM WARNING' : 'SYSTEM INFORMATION';

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, scale: 0.8, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -50 }}
              className={`w-[500px] pointer-events-auto bg-slate-900 border ${borderColor} rounded-2xl p-8 relative overflow-hidden flex flex-col items-center text-center`}
            >
              <div className="absolute inset-0 bg-white/5 animate-pulse pointer-events-none" />
              
              <div className={`p-4 rounded-full mb-6 ${iconBg}`}>
                <AlertOctagon size={64} />
              </div>
              
              <h4 className={`text-2xl font-black uppercase tracking-widest mb-3 ${titleColor}`}>{titleText}</h4>
              <div className="text-sm font-bold text-slate-200 uppercase tracking-wider mb-4 bg-slate-800/50 border border-slate-700 px-4 py-2 rounded">
                SERVICE: {toast.service}
              </div>
              <p className="text-lg text-slate-300 font-semibold leading-snug mb-8">{toast.message}</p>
              
              <button 
                onClick={() => resolveAlert(toast.id)}
                className={`px-8 py-3 text-white font-bold rounded-xl transition-colors flex items-center gap-2 ${btnColor}`}
              >
                <CheckCircle size={20} />
                ACKNOWLEDGE & RESOLVE
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
