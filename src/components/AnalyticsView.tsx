import React from 'react';
import { Archive, History, Download, CheckCircle2, Zap } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { ProjectHealthRow } from './SharedComponents';
import { ViewType } from '../types';

interface AnalyticsViewProps {
  setView: (v: ViewType) => void;
}

const velocityData = [
  { name: 'S24', planned: 60, completed: 65 },
  { name: 'S25', planned: 75, completed: 70 },
  { name: 'S26', planned: 55, completed: 45 },
  { name: 'S27', planned: 85, completed: 90 },
  { name: 'S28', planned: 70, completed: 80 },
  { name: 'S29', planned: 90, completed: 85 },
];

const resolutionData = [
  { name: 'WK 01', days: 4.0 },
  { name: 'WK 02', days: 3.5 },
  { name: 'WK 03', days: 3.8 },
  { name: 'WK 04', days: 2.0 },
  { name: 'WK 05', days: 2.2 },
  { name: 'WK 06', days: 1.8 },
];

export const AnalyticsView = ({ setView }: AnalyticsViewProps) => {
  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-2 duration-300">
       <header className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6">
          <div>
             <h1 className="text-3xl font-bold tracking-tight mb-2 text-on-surface">Team Insights & Performance</h1>
             <p className="text-on-surface-variant font-medium">Real-time overview of engineering velocity and organizational health.</p>
          </div>
          <div className="flex gap-3 w-full sm:w-auto">
             <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 border border-outline-variant px-4 py-2 rounded-xl text-sm font-semibold bg-surface-container-lowest hover:bg-surface-container transition-colors cursor-pointer text-on-surface">
                <History size={16} /> Last 14 Days
             </button>
             <button 
              onClick={() => alert('Exporting analytics report...')}
              className="flex-1 sm:flex-none flex items-center justify-center gap-2 border border-outline-variant px-4 py-2 rounded-xl text-sm font-semibold bg-surface-container-lowest hover:bg-surface-container transition-colors cursor-pointer text-on-surface"
             >
                <Download size={16} /> Export Report
             </button>
          </div>
       </header>

       <div className="grid grid-cols-12 gap-6">
          <section className="col-span-12 lg:col-span-8 bg-surface-container-lowest border border-outline-variant p-8 rounded-2xl shadow-sm">
             <div className="flex justify-between items-center mb-8">
                <h2 className="text-lg font-bold flex items-center gap-2 text-on-surface">
                   <Archive size={20} className="text-on-surface-variant" /> Project Health
                </h2>
                <span className="label-caps font-black text-on-surface-variant opacity-50 text-[10px]">GLOBAL STATUS: STABLE</span>
             </div>
             <div className="space-y-2">
                <ProjectHealthRow name="Core Infrastructure v2" sub="Architecture & Backend" progress={82} status="ON TRACK" statusColor="emerald" />
                <ProjectHealthRow name="Mobile App Refresh" sub="UI/UX Revamp" progress={45} status="AT RISK" statusColor="amber" />
                <ProjectHealthRow name="Analytics Dashboard" sub="Data Engineering" progress={94} status="STABLE" statusColor="emerald" />
                <ProjectHealthRow name="API Documentation" sub="Developer Experience" progress={12} status="CRITICAL" statusColor="rose" />
                <ProjectHealthRow name="Legacy Migration" sub="Security & Compliance" progress={0} status="QUEUED" statusColor="slate" />
             </div>
          </section>

          <section className="col-span-12 lg:col-span-4 bg-surface-container-lowest border border-outline-variant p-8 rounded-2xl flex flex-col items-center shadow-sm relative overflow-hidden">
             <h2 className="w-full text-lg font-bold flex items-center gap-2 mb-8 text-on-surface">
                <CheckCircle2 size={20} className="text-on-surface-variant" /> Team Health
             </h2>
             <div className="relative w-40 h-40 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90">
                   <circle cx="80" cy="80" r="72" className="fill-transparent stroke-surface-container" strokeWidth="12" />
                   <circle cx="80" cy="80" r="72" className="fill-transparent stroke-primary" strokeWidth="12" strokeDasharray="452" strokeDashoffset="113" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                   <span className="text-4xl font-black text-on-surface">75%</span>
                   <span className="label-caps text-[10px] font-bold text-on-surface-variant">OPTIMAL</span>
                </div>
             </div>
             <p className="text-center text-on-surface-variant text-sm mt-8 px-4 leading-relaxed font-medium">Workload is currently balanced. High burnout risk for 2 team members identified.</p>
             <div className="w-full mt-8 space-y-3 pb-4">
                <div className="flex justify-between text-xs font-medium"><span className="text-on-surface-variant">Distribution Variance</span><span className="font-mono text-on-surface font-bold">±12%</span></div>
                <div className="flex justify-between text-xs font-medium"><span className="text-on-surface-variant">Context Switch Freq</span><span className="font-mono text-amber-600 font-bold">High</span></div>
             </div>
             <button 
                onClick={() => alert('Opening workload balancer...')}
                className="w-full mt-auto py-3 bg-primary text-on-primary rounded-xl font-bold text-sm shadow-md hover:opacity-90 transition-all cursor-pointer"
             >
              Balance Workloads
             </button>
          </section>

          <section className="col-span-12 lg:col-span-6 bg-surface-container-lowest border border-outline-variant p-8 rounded-2xl h-[400px] flex flex-col shadow-sm">
             <div className="flex justify-between items-start mb-8">
                <div>
                   <h3 className="text-lg font-bold text-on-surface">Team Velocity</h3>
                   <p className="text-sm text-on-surface-variant font-medium">Tasks completed vs. planned (Last 6 Sprints)</p>
                </div>
                <div className="flex gap-4 label-caps font-bold text-[10px] text-on-surface-variant">
                   <div className="flex items-center gap-1.5"><div className="w-2 h-2 bg-on-surface-variant rounded-full" /> PLANNED</div>
                   <div className="flex items-center gap-1.5"><div className="w-2 h-2 bg-primary rounded-full" /> COMPLETED</div>
                </div>
             </div>
             <div className="flex-1 w-full min-h-0">
                <ResponsiveContainer width="100%" height="100%">
                   <BarChart data={velocityData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontFamily: 'monospace', fontWeight: 600 }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fontFamily: 'monospace', fontWeight: 600 }} />
                      <Tooltip cursor={{ fill: 'rgba(0,0,0,0.02)' }} />
                      <Bar dataKey="planned" fill="#444748" radius={[2, 2, 0, 0]} />
                      <Bar dataKey="completed" fill="#000000" radius={[2, 2, 0, 0]} />
                   </BarChart>
                </ResponsiveContainer>
             </div>
          </section>

          <section className="col-span-12 lg:col-span-6 bg-surface-container-lowest border border-outline-variant p-8 rounded-2xl h-[400px] flex flex-col shadow-sm relative">
             <div className="flex flex-col sm:flex-row justify-between items-start mb-8 gap-4">
                <div>
                   <h3 className="text-lg font-bold text-on-surface">Blocker Resolution Time</h3>
                   <p className="text-sm text-on-surface-variant font-medium">Average days to resolve critical blockers</p>
                </div>
                <div className="bg-emerald-500/10 text-emerald-600 px-2 py-1 rounded-full label-caps text-[10px] flex items-center gap-1 font-black border border-emerald-500/20">
                   <Zap size={12} /> 14% IMPROVEMENT
                </div>
             </div>
             <div className="flex-1 w-full min-h-0">
                <ResponsiveContainer width="100%" height="100%">
                   <AreaChart data={resolutionData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                      <defs>
                         <linearGradient id="colorDays" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#000000" stopOpacity={0.15}/>
                            <stop offset="95%" stopColor="#000000" stopOpacity={0}/>
                         </linearGradient>
                      </defs>
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontFamily: 'monospace', fontWeight: 600 }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fontFamily: 'monospace', fontWeight: 600 }} />
                      <Tooltip />
                      <Area type="monotone" dataKey="days" stroke="#000000" strokeWidth={3} fillOpacity={1} fill="url(#colorDays)" />
                   </AreaChart>
                </ResponsiveContainer>
             </div>
             <div className="absolute top-24 right-12 text-right hidden sm:block">
                <span className="text-3xl font-black text-on-surface tracking-tighter">1.8d</span>
                <span className="block label-caps font-black text-[10px] text-on-surface-variant">AVG RESOLVE</span>
             </div>
          </section>
       </div>
    </div>
  );
};
