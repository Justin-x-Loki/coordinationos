import React from 'react';
import { AlertCircle, ChevronRight, CheckCircle2 } from 'lucide-react';
import { cn } from '../lib/utils';
import { ViewType } from '../types';

export const TaskItem = ({ urgency, title, subtitle, status, color, onClick }: any) => (
  <div 
    onClick={onClick}
    className="group flex items-center gap-4 py-3 px-4 border border-transparent hover:border-outline-variant hover:bg-surface transition-all cursor-pointer"
  >
    {urgency === 'CRITICAL' ? <AlertCircle size={18} className="text-rose-500" /> : <div className="w-[18px] h-[18px] rounded-full border-2 border-outline-variant" />}
    <div className="flex-1">
      <h3 className="text-sm font-semibold text-on-surface">{title}</h3>
      <p className="text-xs text-on-surface-variant">{subtitle}</p>
    </div>
    <div className="flex items-center gap-6">
      <span className={cn("mono-data px-2 py-0.5 rounded text-[10px] font-bold", 
        color === 'error' ? "bg-rose-500 text-on-primary" : 
        color === 'secondary' ? "bg-secondary/10 text-secondary border border-secondary/20" : 
        "bg-surface-container text-on-surface-variant border border-outline-variant"
      )}>{urgency}</span>
      <span className="mono-data text-on-surface-variant text-[11px] min-w-[70px] text-right">{status}</span>
      <ChevronRight size={16} className="text-outline transition-opacity opacity-0 group-hover:opacity-100" />
    </div>
  </div>
);

export const ActivityItem = ({ icon, title, subtitle, time }: any) => (
  <div className="flex gap-4">
    <div className="bg-surface-container w-8 h-8 rounded-full border border-outline-variant flex items-center justify-center shrink-0">
      {icon}
    </div>
    <div className="space-y-0.5">
      <div className="text-sm text-on-surface">{title}</div>
      {subtitle && <p className="text-sm italic text-on-surface-variant">{subtitle}</p>}
      <span className="mono-data text-on-surface-variant text-[11px] block">{time}</span>
    </div>
  </div>
);

export const ResolutionItem = ({ title, sub }: any) => (
  <div className="relative pl-6 border-l border-on-primary/20">
     <div className="absolute left-[-4.5px] top-1.5 w-2 h-2 rounded-full bg-emerald-500" />
     <p className="text-sm font-bold text-on-primary">{title}</p>
     <p className="text-[10px] text-on-primary/60">{sub}</p>
  </div>
);

export const OutlookCard = ({ status, color, title, detail }: any) => (
  <div className="bg-surface-container-low p-4 rounded-xl border border-outline-variant">
     <div className="flex items-center gap-2 mb-2">
        <div className={cn("w-2 h-2 rounded-full", color === 'rose' ? "bg-rose-500" : color === 'emerald' ? "bg-emerald-500" : "bg-amber-500")} />
        <span className="label-caps text-[10px] text-on-surface-variant">{status}</span>
     </div>
     <p className="text-sm font-bold mb-1">{title}</p>
     <p className="text-xs text-on-surface-variant">{detail}</p>
  </div>
);

export const DetailItem = ({ label, value }: any) => (
  <div className="py-2 border-b border-outline-variant/30 last:border-0">
     <span className="label-caps text-[10px] text-on-surface-variant block mb-2">{label}</span>
     {value}
  </div>
);

export const ProjectHealthRow = ({ name, sub, progress, status, statusColor }: any) => (
  <div className="grid grid-cols-12 items-center py-4 border-b border-outline-variant/30 last:border-0 group">
     <div className="col-span-12 md:col-span-5 flex items-center gap-4 mb-2 md:mb-0">
        <div className={cn("w-2 h-2 rounded-full", 
            statusColor === 'emerald' ? "bg-emerald-500" : 
            statusColor === 'amber' ? "bg-amber-500" : 
            statusColor === 'rose' ? "bg-rose-500" : "bg-slate-400"
        )} />
        <div>
           <p className="font-bold text-sm text-on-surface">{name}</p>
           <p className="text-[10px] text-on-surface-variant">{sub}</p>
        </div>
     </div>
     <div className="col-span-8 md:col-span-4">
        <div className="w-full bg-surface-container h-1.5 rounded-full overflow-hidden">
           <div className="bg-primary h-full" style={{ width: `${progress}%` }} />
        </div>
        <p className="mono-data text-[9px] text-on-surface-variant mt-1.5">{progress}% Complete</p>
     </div>
     <div className="col-span-4 md:col-span-3 text-right">
        <span className={cn(
          "label-caps px-2 py-0.5 rounded-full border text-[9px]",
          statusColor === 'emerald' ? "bg-emerald-500/5 text-emerald-600 border-emerald-500/10" : 
          statusColor === 'amber' ? "bg-amber-500/5 text-amber-600 border-amber-500/10" : 
          statusColor === 'rose' ? "bg-rose-500/5 text-rose-600 border-rose-500/10" :
          "bg-slate-500/5 text-slate-600 border-slate-500/10"
        )}>{status}</span>
     </div>
  </div>
);
