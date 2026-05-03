import React, { useState } from 'react';
import { ChevronRight, Archive, CheckCircle2, Gavel } from 'lucide-react';
import { DetailItem } from './SharedComponents';
import { cn } from '../lib/utils';
import { ViewType } from '../types';

interface TaskDetailViewProps {
  setView: (v: ViewType) => void;
}

export const TaskDetailView = ({ setView }: TaskDetailViewProps) => {
  const [completedSubtasks, setCompletedSubtasks] = useState<number[]>([0, 1, 2]);

  const toggleSubtask = (index: number) => {
    setCompletedSubtasks(prev => 
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
    );
  };

  const subtasks = [
    { t: "Audit existing Redis cluster capacity" },
    { t: "Prototype sliding window script in Lua" },
    { t: "Draft performance benchmark report" },
    { t: "Implement gateway middleware integration" },
    { t: "Shadow traffic test on staging" },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
       <div className="flex items-center gap-2 text-on-surface-variant text-[10px] font-black uppercase tracking-widest">
          <span className="hover:text-on-surface cursor-pointer" onClick={() => setView('dashboard')}>DASHBOARD</span> 
          <ChevronRight size={10} /> 
          <span className="hover:text-on-surface cursor-pointer" onClick={() => setView('board')}>PROJECT ALPHA</span> 
          <ChevronRight size={10} /> 
          <span className="text-on-surface">T-1024</span>
       </div>

       <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div className="space-y-3">
             <h1 className="text-2xl font-bold tracking-tight text-on-surface">Refactor API Gateway rate-limiting logic for High-Throughput Tier</h1>
             <div className="flex flex-wrap items-center gap-3">
                <span className="px-2.5 py-0.5 bg-emerald-500/10 text-emerald-600 label-caps rounded-full border border-emerald-500/20 flex items-center gap-1.5 font-bold">
                   <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                   IN PROGRESS
                </span>
                <span className="label-caps text-on-surface-variant font-bold border border-outline-variant px-2 py-0.5 rounded-full">PRIORITY: HIGH</span>
                <span className="text-on-surface-variant text-xs font-medium">• Created 2 days ago by Sarah Chen</span>
             </div>
          </div>
          <div className="flex gap-3 w-full md:w-auto">
             <button className="flex-1 md:flex-none px-4 py-2 border border-outline-variant rounded-xl text-sm font-semibold hover:bg-surface-container transition-colors flex items-center justify-center gap-2 cursor-pointer">
                <Archive size={16} /> Share
             </button>
             <button 
                onClick={() => { alert('Task completed!'); setView('board'); }}
                className="flex-1 md:flex-none px-4 py-2 bg-primary text-on-primary rounded-xl text-sm font-black shadow-md hover:opacity-90 transition-all flex items-center justify-center gap-2 cursor-pointer"
             >
                <CheckCircle2 size={16} /> Complete Task
             </button>
          </div>
       </header>

       <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 lg:col-span-8 space-y-6">
             <section className="bg-surface-container-lowest border border-outline-variant p-6 rounded-2xl shadow-sm">
                <h3 className="text-lg font-bold mb-4 text-on-surface">Description</h3>
                <p className="text-on-surface-variant leading-relaxed font-normal">
                   Our current rate-limiting implementation is causing latency spikes for users on the High-Throughput tier during traffic bursts. We need to transition from the simple token bucket algorithm to a Redis-backed sliding window counter to ensure fairer distribution and sub-millisecond overhead.
                </p>
             </section>

             <section className="bg-surface-container-lowest border border-outline-variant p-6 rounded-2xl shadow-sm">
                <div className="flex justify-between items-center mb-6">
                   <h3 className="text-lg font-bold text-on-surface">Subtasks</h3>
                   <span className="mono-data text-[10px] text-on-surface-variant font-bold">{completedSubtasks.length}/{subtasks.length} COMPLETED</span>
                </div>
                <div className="space-y-4">
                   {subtasks.map((s, i) => (
                     <div 
                        key={i} 
                        className="flex items-center gap-4 group cursor-pointer"
                        onClick={() => toggleSubtask(i)}
                     >
                        <button className={cn(
                          "w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all",
                          completedSubtasks.includes(i) ? "bg-emerald-500 border-emerald-500 text-on-primary shadow-sm" : "border-outline group-hover:border-primary"
                        )}>
                           {completedSubtasks.includes(i) && <CheckCircle2 size={12} />}
                        </button>
                        <span className={cn("text-sm flex-1 font-medium transition-all", completedSubtasks.includes(i) ? "text-on-surface-variant line-through" : "text-on-surface")}>{s.t}</span>
                     </div>
                   ))}
                   <button 
                    onClick={(e) => { e.stopPropagation(); alert('New subtask modal'); }}
                    className="text-secondary text-xs font-black label-caps mt-2 hover:underline cursor-pointer"
                   >
                    + Add Subtask
                   </button>
                </div>
             </section>
          </div>

          <div className="col-span-12 lg:col-span-4 space-y-6">
             <section className="bg-surface-container-lowest border border-outline-variant p-6 rounded-2xl shadow-sm">
                <h3 className="text-sm font-black label-caps mb-4 text-on-surface-variant tracking-widest">Details</h3>
                <div className="space-y-4">
                   <DetailItem label="ASSIGNEE" value={<div className="flex items-center gap-2"><div className="w-6 h-6 rounded-full bg-surface-container overflow-hidden"><img src="https://i.pravatar.cc/100?img=32" className="w-full h-full object-cover" /></div><span className="text-sm font-bold text-on-surface">Sarah Chen</span></div>} />
                   <DetailItem label="DUE DATE" value={<div className="flex items-center gap-2"><span className="text-sm font-bold text-on-surface">Oct 24, 2023</span><span className="text-[10px] text-rose-500 font-black">IN 3 DAYS</span></div>} />
                   <DetailItem label="EFFORT" value={<span className="text-sm font-bold text-on-surface">8 Story Points</span>} />
                </div>
                <button 
                  onClick={() => alert('Opening Decision Logger...')}
                  className="w-full mt-6 bg-primary text-on-primary py-3 rounded-xl font-black text-sm shadow-md flex items-center justify-center gap-2 hover:opacity-90 transition-all cursor-pointer"
                >
                  <Gavel size={16} /> Log Decision
                </button>
             </section>
          </div>
       </div>
    </div>
  );
};
