import React from 'react';
import { Cloud, Server, Database, Activity, CheckCircle, XCircle, GitBranch, Play, Clock } from 'lucide-react';

export function CloudInfrastructurePanel() {
  const regions = [
    { name: 'us-east-1', status: 'healthy', latency: '42ms', load: '65%' },
    { name: 'eu-central-1', status: 'healthy', latency: '118ms', load: '40%' },
    { name: 'ap-southeast-1', status: 'warning', latency: '240ms', load: '85%' },
  ];

  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6">
      <h2 className="text-xl font-bold flex items-center gap-2 text-slate-200 mb-6">
        <Cloud className="text-blue-500" />
        Cloud Infrastructure (AWS)
      </h2>
      <div className="space-y-4">
        {regions.map(r => (
          <div key={r.name} className="flex items-center justify-between p-3 bg-slate-800/50 rounded-xl border border-slate-700/50">
            <div className="flex items-center gap-3">
              <div className={`w-2 h-2 rounded-full ${r.status === 'healthy' ? 'bg-emerald-500 shadow-[0_0_8px_#10b981]' : 'bg-amber-500 animate-pulse shadow-[0_0_8px_#f59e0b]'}`} />
              <span className="font-bold text-slate-300">{r.name}</span>
            </div>
            <div className="flex items-center gap-6 text-sm">
              <div className="text-slate-400">Load: <span className="text-slate-200">{r.load}</span></div>
              <div className="text-slate-400">Ping: <span className="text-slate-200">{r.latency}</span></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CICDPanel() {
  const pipelines = [
    { repo: 'observeops/api-gateway', branch: 'main', status: 'success', time: '2m ago' },
    { repo: 'observeops/auth-service', branch: 'feature/oauth', status: 'building', time: 'In progress' },
    { repo: 'observeops/payment-service', branch: 'hotfix/stripe', status: 'failed', time: '15m ago' },
  ];

  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6">
      <h2 className="text-xl font-bold flex items-center gap-2 text-slate-200 mb-6">
        <GitBranch className="text-purple-500" />
        CI/CD Pipelines (GitHub Actions)
      </h2>
      <div className="space-y-4">
        {pipelines.map((p, i) => (
          <div key={i} className="p-3 bg-slate-800/50 rounded-xl border border-slate-700/50 flex items-center justify-between">
            <div>
              <div className="font-bold text-slate-300 flex items-center gap-2">
                {p.repo}
              </div>
              <div className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                <GitBranch size={12} /> {p.branch}
              </div>
            </div>
            <div className="flex flex-col items-end gap-1">
              <div className="flex items-center gap-1 text-sm font-bold">
                {p.status === 'success' && <><CheckCircle size={14} className="text-emerald-500" /> <span className="text-emerald-500">SUCCESS</span></>}
                {p.status === 'failed' && <><XCircle size={14} className="text-rose-500" /> <span className="text-rose-500">FAILED</span></>}
                {p.status === 'building' && <><Play size={14} className="text-amber-500 animate-pulse" /> <span className="text-amber-500">BUILDING</span></>}
              </div>
              <div className="text-xs text-slate-500 flex items-center gap-1"><Clock size={12}/> {p.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
