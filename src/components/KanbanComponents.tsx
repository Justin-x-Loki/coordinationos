import React from 'react';
import { Plus, MoreHorizontal, Terminal, HelpCircle, History as HistoryIcon, ClipboardList, Archive } from 'lucide-react';
import { cn } from '../lib/utils';

export const KanbanColumn = ({ title, count, color, opacity, children }: any) => (
  <div className={cn("flex flex-col gap-4 min-w-[280px]", opacity && "opacity-60")}>
    <div className="flex items-center justify-between px-2">
      <div className="flex items-center gap-2">
        <span className={cn("label-caps font-bold", color === 'rose' ? "text-rose-500" : "text-on-surface-variant")}>{title}</span>
        <span className="bg-surface-container px-1.5 py-0.5 rounded text-[10px] font-bold text-on-surface-variant">{count}</span>
      </div>
      <button className="text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"><Plus size={16} /></button>
    </div>
    <div className="space-y-4">
      {children}
    </div>
  </div>
);

export const KanbanCard = ({ tag, title, subtitle, comments, attachments, decision, accent, done, onClick }: any) => (
  <div 
    onClick={onClick}
    className={cn(
      "bg-surface-container-lowest p-4 border rounded-xl transition-all group cursor-pointer",
      accent === 'emerald' ? "border-emerald-500 shadow-sm border-l-4" : 
      accent === 'rose' ? "border-rose-500/20" : "border-outline-variant hover:border-outline shadow-xs"
    )}
  >
    <div className="flex justify-between items-start mb-2">
      {tag && <span className={cn(
        "label-caps text-[9px] px-1.5 py-0.5 rounded font-bold",
        accent === 'emerald' ? "bg-emerald-500/10 text-emerald-600" : 
        accent === 'rose' ? "bg-rose-500/10 text-rose-500" : "bg-surface-container text-on-surface-variant"
      )}>{tag}</span>}
      <button className="text-on-surface-variant/30 group-hover:text-on-surface-variant transition-colors cursor-pointer"><MoreHorizontal size={16} /></button>
    </div>
    <h4 className={cn("text-sm font-semibold mb-3 text-on-surface", done && "line-through text-on-surface-variant")}>{title}</h4>
    {subtitle && <p className="text-[10px] text-on-surface-variant font-medium">{subtitle}</p>}
    
    {decision && (
      <div className={cn(
        "p-2 rounded-lg mb-3 border",
        decision.type === 'info' ? "bg-secondary/5 border-secondary/10" : 
        decision.type === 'help' ? "bg-surface-container border-outline-variant/30" : "bg-amber-500/5 border-amber-500/10"
      )}>
        <div className="flex items-center gap-1.5 mb-1">
          {decision.type === 'info' ? <Terminal size={10} className="text-secondary" /> : decision.type === 'help' ? <HelpCircle size={10} className="text-on-surface-variant" /> : <HistoryIcon size={10} className="text-amber-600" />}
          <span className={cn(
            "text-[9px] font-black uppercase tracking-tight",
            decision.type === 'info' ? "text-secondary" : decision.type === 'help' ? "text-on-surface-variant" : "text-amber-600"
          )}>{decision.type === 'info' ? 'Latest Decision' : decision.type === 'help' ? 'Pending Decision' : 'Decision: Design Refactor'}</span>
        </div>
        <p className={cn(
          "text-[11px] leading-relaxed italic font-normal",
          decision.type === 'info' ? "text-secondary" : decision.type === 'help' ? "text-on-surface-variant" : "text-amber-700"
        )}>{decision.text}</p>
      </div>
    )}

    {(comments || attachments) && (
      <div className="flex items-center gap-3 mt-1">
        {comments && <div className="flex items-center gap-1 text-[10px] text-on-surface-variant font-medium"><ClipboardList size={12} /> {comments}</div>}
        {attachments && <div className="flex items-center gap-1 text-[10px] text-on-surface-variant font-medium"><Archive size={12} /> {attachments}</div>}
      </div>
    )}
  </div>
);
