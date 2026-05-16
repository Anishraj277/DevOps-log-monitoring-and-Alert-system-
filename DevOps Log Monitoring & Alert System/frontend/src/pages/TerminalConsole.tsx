import React, { useState, useEffect, useRef } from 'react';
import { Terminal as TerminalIcon } from 'lucide-react';
import { useWebSocket } from '../context/WebSocketContext';

export default function TerminalConsole() {
  const [logs, setLogs] = useState<string[]>([]);
  const bottomRef = useRef<HTMLDivElement>(null);
  const { client, connected } = useWebSocket();

  useEffect(() => {
    // Initial boot sequence simulation
    const bootSequence = [
      "ObserveOps OS v4.2.1-enterprise",
      "Initializing AI Observability Engine...",
      "Loading predictive models... [OK]",
      "Establishing secure STOMP connections... [OK]",
      "Listening for global telemetry stream on port 4000...",
      "--- STREAM STARTED ---"
    ];
    
    setLogs(bootSequence);
  }, []);

  useEffect(() => {
    if (!client || !connected) return;

    const logSub = client.subscribe('/topic/logs/new', (msg) => {
      const entry = JSON.parse(msg.body);
      const color = entry.level === 'ERROR' ? 'text-rose-500' : 
                    entry.level === 'WARN' ? 'text-amber-500' : 
                    'text-cyan-400';
      
      const time = new Date().toISOString();
      const logString = `[${time}] [${entry.service}] [${entry.level}] ${entry.message}`;
      
      setLogs(prev => {
        const next = [...prev, `<span class="${color}">${logString}</span>`];
        return next.slice(-100); // keep last 100
      });
    });

    const alertSub = client.subscribe('/topic/alerts/new', (msg) => {
      const alert = JSON.parse(msg.body);
      const time = new Date().toISOString();
      const logString = `[${time}] [SYSTEM] [CRITICAL] 🚨 ALERT TRIGGERED: ${alert.message}`;
      setLogs(prev => [...prev, `<span class="text-rose-600 font-bold bg-rose-500/20 px-2 animate-pulse">${logString}</span>`]);
    });

    return () => {
      logSub.unsubscribe();
      alertSub.unsubscribe();
    };
  }, [client, connected]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView();
  }, [logs]);

  return (
    <div className="p-8 h-[calc(100vh-4rem)] flex flex-col">
      <div className="mb-6 flex justify-between items-end shrink-0">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2 text-slate-200">
            <TerminalIcon className="text-cyan-500" />
            Live Telemetry Console
          </h1>
          <p className="text-sm text-slate-400 mt-1">Real-time raw log stream (`tail -f /var/log/observeops/*`)</p>
        </div>
      </div>

      <div className="flex-1 bg-[#0A0A0E] border border-slate-800 rounded-xl font-mono text-sm p-4 overflow-y-auto shadow-[inset_0_0_20px_rgba(0,0,0,0.5)]">
        {logs.map((log, i) => (
          <div key={i} className="mb-1 text-slate-300" dangerouslySetInnerHTML={{ __html: log }} />
        ))}
        <div className="mt-2 flex items-center text-cyan-500">
          <span className="mr-2">root@observeops:~#</span>
          <div className="w-2 h-4 bg-cyan-500 animate-pulse" />
        </div>
        <div ref={bottomRef} />
      </div>
    </div>
  );
}
