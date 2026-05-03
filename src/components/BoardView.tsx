import React from 'react';
import { ClipboardList, Columns3, History as HistoryIcon, Search, Download } from 'lucide-react';
import { KanbanColumn, KanbanCard } from './KanbanComponents';
import { ViewType } from '../types';

interface BoardViewProps {
  setView: (v: ViewType) => void;
}

export const BoardView = ({ setView }: BoardViewProps) => {
  return (
    <div className="flex flex-col lg:flex-row gap-6 h-auto lg:h-[calc(100vh-10rem)]">
      <div className="flex-1 space-y-8 overflow-y-auto lg:pr-2 scrollbar-none">
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight mb-1 text-on-surface">Project Alpha Board</h1>
            <p className="text-on-surface-variant">Core Infrastructure & Scalability Sprint</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex -space-x-2 mr-2">
              {[4, 5, 6].map(i => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-surface bg-surface-container overflow-hidden">
                  <img src={`https://i.pravatar.cc/100?img=${20+i}`} alt="Collaborator" className="w-full h-full object-cover" />
                </div>
              ))}
              <div className="w-8 h-8 rounded-full border-2 border-surface bg-surface-container-high flex items-center justify-center text-[10px] font-bold text-on-surface">+4</div>
            </div>
            <button className="flex items-center gap-2 px-3 py-1.5 border border-outline-variant rounded-md text-sm font-medium hover:bg-surface-container-low transition-colors cursor-pointer">
              <ClipboardList size={16} /> Filter
            </button>
            <button className="flex items-center gap-2 px-3 py-1.5 border border-outline-variant rounded-md text-sm font-medium hover:bg-surface-container-low transition-colors cursor-pointer">
              <Columns3 size={16} /> Columns
            </button>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 min-h-[600px]">
          <KanbanColumn title="Backlog" count={12}>
            <KanbanCard 
               tag="DEVOPS" 
               title="Implement CI/CD pipeline for edge functions" 
               comments={3} 
               attachments={1} 
               onClick={() => setView('tasks')}
            />
            <KanbanCard 
               tag="API" 
               title="Rate limiting for internal service mesh" 
               decision={{ type: 'info', text: 'Proceed with Redis-based token bucket strategy to handle bursty traffic.' }} 
               onClick={() => setView('tasks')}
            />
          </KanbanColumn>
          <KanbanColumn title="In Progress" count={4}>
            <KanbanCard 
               tag="FRONTEND" 
               title="Refactor dashboard widget grid for responsiveness" 
               accent="emerald" 
               decision={{ type: 'history', text: 'Switch from Flexbox to CSS Grid for better control over complex asymmetric layouts.' }} 
               onClick={() => setView('tasks')}
            />
          </KanbanColumn>
          <KanbanColumn title="Blocked" count={2} color="rose">
            <KanbanCard 
               tag="CRITICAL" 
               title="SAML Integration for Enterprise SSO" 
               accent="rose" 
               decision={{ type: 'help', text: 'Waiting on CTO to approve Auth0 plan upgrade for custom domain support.' }} 
               onClick={() => setView('tasks')}
            />
          </KanbanColumn>
          <KanbanColumn title="Done" count={45} opacity>
            <KanbanCard title="Database Migration v2.4" subtitle="Completed 2 days ago" done onClick={() => setView('tasks')} />
          </KanbanColumn>
        </div>
      </div>

      <aside className="w-full lg:w-80 bg-surface-container-lowest border border-outline-variant flex flex-col rounded-2xl overflow-hidden shadow-sm">
        <div className="p-6 border-b border-outline-variant/30">
          <div className="flex items-center justify-between mb-4">
             <h2 className="text-lg font-bold flex items-center gap-2 text-on-surface">
                <HistoryIcon size={18} className="text-on-surface-variant" /> Decision Log
             </h2>
          </div>
          <div className="relative">
             <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
             <input type="text" placeholder="Search decisions..." className="w-full pl-9 pr-4 py-1.5 bg-surface-container-low rounded-lg text-xs outline-none focus:ring-1 focus:ring-primary/20" />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-6 space-y-8 relative max-h-[400px] lg:max-h-none">
          <div className="absolute left-[39px] top-6 bottom-6 w-px bg-outline-variant/30" />
          <DecisionEntry date="OCT 24, 14:32" title="Architecture Shift: Grid vs Flex" desc="Adopt CSS Grid as primary layout engine for complex dashboard components." author="Alex Mitchell" />
          <DecisionEntry date="OCT 23, 09:15" title="Caching Strategy" desc="Implemented Redis-based token bucket for API rate limiting." author="Jane Doe" />
          <DecisionEntry date="OCT 21, 16:45" title="Backend DB Scaling" desc="Horizontal sharding approved for the primary Postgres cluster." author="Kevin Price" />
        </div>
        <div className="p-4 bg-surface-container-low border-t border-outline-variant/30">
           <button 
              onClick={() => alert('Exporting decision log to CSV...')}
              className="w-full bg-primary text-on-primary py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-2 cursor-pointer hover:opacity-90"
           >
              <Download size={14} /> Export Log (CSV)
           </button>
        </div>
      </aside>
    </div>
  );
};

const DecisionEntry = ({ date, title, desc, author }: any) => (
  <div className="relative pl-10">
     <div className="absolute left-[-4.5px] top-1.5 w-2.5 h-2.5 rounded-full bg-primary border-2 border-surface-container-lowest z-10" />
     <span className="mono-data text-[10px] text-on-surface-variant block mb-1 font-bold uppercase">{date}</span>
     <h4 className="text-xs font-bold text-on-surface mb-1">{title}</h4>
     <p className="text-[11px] text-on-surface-variant mb-2 leading-relaxed font-normal italic">{desc}</p>
     <div className="flex items-center gap-1.5 grayscale opacity-60">
        <div className="w-4 h-4 rounded-full bg-surface-container overflow-hidden">
          <img src={`https://i.pravatar.cc/100?u=${author}`} alt="" className="w-full h-full object-cover" />
        </div>
        <span className="text-[10px] font-bold label-caps">{author}</span>
     </div>
  </div>
);
