import React, { useEffect, useState } from 'react';
import { Sparkles, AlertTriangle, Activity, Network } from 'lucide-react';
import api from '../api';
import { useWebSocket } from '../context/WebSocketContext';
import MetricsCards from '../components/MetricsCards';
import Charts from '../components/Charts';
import SimulationPanel from '../components/SimulationPanel';
import LiveLogFeed from '../components/LiveLogFeed';
import ToastManager from '../components/ToastManager';
import TopStatusBanner from '../components/TopStatusBanner';
import ServiceHealth from '../components/ServiceHealth';
import SystemMetrics from '../components/SystemMetrics';
import DockerMonitoring from '../components/DockerMonitoring';
import { CloudInfrastructurePanel, CICDPanel } from '../components/EnterprisePanels';

export default function Dashboard() {
  const [stats, setStats] = useState<any>({});
  const [logs, setLogs] = useState<any[]>([]);
  const [trendData, setTrendData] = useState<any[]>([]);
  const [severityData, setSeverityData] = useState<any[]>([]);
  const [newAlert, setNewAlert] = useState<any>(null);
  const [globalStatus, setGlobalStatus] = useState<'healthy' | 'warning' | 'critical'>('healthy');
  const [serviceStatuses, setServiceStatuses] = useState<Record<string, string>>({});
  const [systemMetrics, setSystemMetrics] = useState<any>(null);

  const { client, connected } = useWebSocket();

  useEffect(() => {
    fetchDashboardData();
  }, []);

  useEffect(() => {
    if (!client || !connected) {
      if (!connected) {
        setNewAlert({
          id: 'conn_dropped_' + Date.now(),
          type: 'SERVER_OFFLINE',
          severity: 'CRITICAL',
          message: 'Backend Server Unreachable. WebSocket connection lost.',
          service: 'ObserveOps-Core'
        });
        setGlobalStatus('critical');
      }
      return;
    }

    setGlobalStatus('healthy');

    const logSub = client.subscribe('/topic/logs/new', (msg) => {
      const entry = JSON.parse(msg.body);
      setLogs((prev) => [entry, ...prev].slice(0, 50));
      updateStatsLocally(entry);
    });

    const alertSub = client.subscribe('/topic/alerts/new', (alert) => {
      const parsed = JSON.parse(alert.body);
      setNewAlert(parsed);
      if (parsed.severity === 'CRITICAL') setGlobalStatus('critical');
      else setGlobalStatus('warning');
    });

    const metricsSub = client.subscribe('/topic/metrics/system', (msg) => {
      setSystemMetrics(JSON.parse(msg.body));
    });

    return () => {
      logSub.unsubscribe();
      alertSub.unsubscribe();
      metricsSub.unsubscribe();
    };
  }, [client, connected]);

  const fetchDashboardData = async () => {
    try {
      const [statsRes, logsRes] = await Promise.all([
        api.get('/dashboard/stats'),
        api.get('/logs?limit=50')
      ]);

      const s = statsRes.data;
      setStats({
        total: s.totalLogs || 0,
        errors: 0,
        warnings: 0,
        info: 0,
        activeAlerts: s.activeAlerts || 0,
        openIncidents: s.openIncidents || 0,
      });

      setLogs(logsRes.data);
    } catch (err) {
      console.error('Failed to fetch dashboard data', err);
    }
  };

  const updateStatsLocally = (entry: any) => {
    setStats((prev: any) => {
      const isError = entry.level === 'ERROR';
      const isWarn = entry.level === 'WARN';
      const isInfo = entry.level === 'INFO';
      return {
        ...prev,
        total: (prev.total || 0) + 1,
        errors: (prev.errors || 0) + (isError ? 1 : 0),
        warnings: (prev.warnings || 0) + (isWarn ? 1 : 0),
        info: (prev.info || 0) + (isInfo ? 1 : 0)
      };
    });
  };

  return (
    <>
      <div className="-mx-8 -mt-8 mb-8">
        <TopStatusBanner status={globalStatus} />
      </div>

      <ToastManager newAlert={newAlert} />

      <div className="mb-6 flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Observability Center</h1>
          <p className="text-sm text-slate-400 mt-1">Real-time system health and metric simulation.</p>
        </div>
      </div>

      <MetricsCards stats={stats} />

      <SystemMetrics metrics={systemMetrics} />
      <ServiceHealth statuses={serviceStatuses} />
      
      {/* AI Predictive Intelligence Panel */}
      <div className="mb-8 bg-slate-900/50 border border-purple-500/30 rounded-2xl p-6 relative overflow-hidden shadow-[0_0_20px_rgba(168,85,247,0.1)]">
        <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
          <Sparkles size={150} className="text-purple-400" />
        </div>
        <h2 className="text-xl font-bold flex items-center gap-2 text-purple-400 mb-6">
          <Sparkles size={20} className="animate-pulse" />
          AI Predictive Engine
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 relative z-10">
          <div className="bg-slate-800/50 border-l-4 border-amber-500 p-4 rounded-r-xl">
            <h4 className="font-bold text-amber-400 flex items-center gap-2"><AlertTriangle size={16}/> Capacity Warning</h4>
            <p className="text-sm text-slate-300 mt-1">Database-master disk usage may exceed 90% in <span className="font-bold text-amber-500">2.5 hours</span> based on current write velocity.</p>
          </div>
          <div className="bg-slate-800/50 border-l-4 border-cyan-500 p-4 rounded-r-xl">
            <h4 className="font-bold text-cyan-400 flex items-center gap-2"><Activity size={16}/> Traffic Trend</h4>
            <p className="text-sm text-slate-300 mt-1">User traffic is 15% lower than the historical 30-day moving average. No scaling required.</p>
          </div>
          <div className="bg-slate-800/50 border-l-4 border-purple-500 p-4 rounded-r-xl">
            <h4 className="font-bold text-purple-400 flex items-center gap-2"><Network size={16}/> Network Topology</h4>
            <p className="text-sm text-slate-300 mt-1">API Gateway latency is slowly increasing. Predictive models suggest a minor bottleneck forming.</p>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2">
          <Charts trendData={trendData} severityData={severityData} volumeData={[]} />
        </div>
        <div>
          <DockerMonitoring />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <SimulationPanel />
        <LiveLogFeed logs={logs} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <CloudInfrastructurePanel />
        <CICDPanel />
      </div>
    </>
  );
}
