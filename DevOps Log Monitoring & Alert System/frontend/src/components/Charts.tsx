import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar } from 'recharts';
import { BarChart3, PieChart as PieIcon, LineChart } from 'lucide-react';

export default function Charts({ trendData, severityData, volumeData }: { trendData: any[], severityData: any[], volumeData: any[] }) {
  const COLORS = ['#8b5cf6', '#06b6d4', '#d946ef', '#f59e0b'];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
      <div className="bg-[var(--color-cyber-card)] rounded-2xl border border-[var(--color-cyber-border)] p-6 lg:col-span-2">
        <div className="flex items-center gap-2 mb-6">
          <LineChart className="text-purple-400 w-5 h-5" />
          <h2 className="text-lg font-bold text-slate-200">Error Trend (24h)</h2>
        </div>
        <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={trendData}>
              <defs>
                <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#d946ef" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#d946ef" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis dataKey="hour" stroke="#64748b" fontSize={10} tickFormatter={(val) => new Date(val).getHours() + ':00'} />
              <YAxis stroke="#64748b" fontSize={10} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0d0d2b', border: '1px solid rgba(139,92,246,0.3)', borderRadius: '12px' }}
                itemStyle={{ color: '#d946ef' }}
                labelFormatter={(val) => new Date(val).toLocaleString()}
              />
              <Area type="monotone" dataKey="count" stroke="#d946ef" strokeWidth={2} fillOpacity={1} fill="url(#colorCount)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-[var(--color-cyber-card)] rounded-2xl border border-[var(--color-cyber-border)] p-6">
        <div className="flex items-center gap-2 mb-6">
          <PieIcon className="text-cyan-400 w-5 h-5" />
          <h2 className="text-lg font-bold text-slate-200">Severity Mix</h2>
        </div>
        <div className="h-[250px] w-full relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={severityData}
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
                stroke="none"
              >
                {severityData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ backgroundColor: '#0d0d2b', border: '1px solid rgba(139,92,246,0.3)', borderRadius: '12px' }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-2xl font-bold text-slate-200">{severityData.reduce((a, b) => a + b.value, 0)}</span>
            <span className="text-xs text-slate-400 uppercase">Total Logs</span>
          </div>
        </div>
      </div>
    </div>
  );
}
