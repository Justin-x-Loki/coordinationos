import React from 'react';
import { MoreHorizontal, AlertCircle, Terminal, CheckCircle2 } from 'lucide-react';
import { TaskItem, ActivityItem } from './SharedComponents';
import { cn } from '../lib/utils';
import { ViewType } from '../types';

interface DashboardViewProps {
  setView: (v: ViewType) => void;
}

export const DashboardView = ({ setView }: DashboardViewProps) => {
  return (
    <div className="space-y-10">
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2 text-on-surface">Command Center</h1>
          <p className="text-on-surface-variant">Good morning, Julian. You have <span 
            onClick={() => setView('blockers')}
            className="text-secondary font-semibold cursor-pointer hover:underline"
          >3 blockers</span> requiring immediate attention.</p>
        </div>
        <div className="flex -space-x-2">
          {[1, 2, 3].map(i => (
            <div key={i} className="w-8 h-8 rounded-full border-2 border-surface bg-surface-container flex items-center justify-center overflow-hidden">
              <img src={`https://i.pravatar.cc/100?img=${10+i}`} alt="Teammate" className="w-full h-full object-cover" />
            </div>
          ))}
          <div className="w-8 h-8 rounded-full border-2 border-surface bg-surface-container-high flex items-center justify-center text-[10px] font-bold text-on-surface">+4</div>
        </div>
      </header>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-8 space-y-6">
          <section className="bg-surface-container-lowest border border-outline-variant p-6 rounded-xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold tracking-tight text-on-surface">My Tasks</h2>
              <div className="flex gap-2">
                <span className="bg-surface-container px-2 py-1 rounded label-caps text-on-surface-variant">Urgency</span>
                <button className="text-on-surface-variant cursor-pointer hover:text-on-surface"><MoreHorizontal size={18} /></button>
              </div>
            </div>
            <div className="space-y-1">
              <TaskItem 
                urgency="CRITICAL" 
                title="Refactor authentication middleware" 
                subtitle="Security patch for OAuth 2.0 flow" 
                status="Due Today" 
                color="error" 
                onClick={() => setView('tasks')}
              />
              <TaskItem 
                urgency="MEDIUM" 
                title="Update API Documentation" 
                subtitle="v2.4 endpoint changes" 
                status="Tomorrow" 
                color="secondary" 
                onClick={() => setView('tasks')}
              />
              <TaskItem 
                urgency="LOW" 
                title="Design review for mobile nav" 
                subtitle="Reviewing @sarah's latest prototypes" 
                status="Nov 24" 
                color="on-surface-variant" 
                onClick={() => setView('tasks')}
              />
            </div>
            <button 
              onClick={() => setView('board')}
              className="w-full mt-4 py-2 border border-outline-variant rounded-lg text-sm font-medium text-on-surface-variant hover:bg-surface-container transition-colors cursor-pointer"
            >
              View Full Board
            </button>
          </section>

          <section className="bg-surface-container-lowest border border-outline-variant p-6 rounded-xl">
            <div className="flex items-center gap-2 mb-6 text-rose-500">
               <AlertCircle size={20} />
               <h2 className="text-lg font-semibold tracking-tight">Blockers for Review</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <div className="p-4 bg-rose-500/5 border border-rose-500/10 rounded-lg">
                  <div className="flex justify-between mb-2">
                    <span className="label-caps text-rose-500">ACTION REQUIRED</span>
                    <span className="mono-data text-on-surface-variant">2h ago</span>
                  </div>
                  <h3 className="font-semibold mb-1 text-on-surface">Staging environment is down</h3>
                  <p className="text-sm text-on-surface-variant mb-4 font-normal">@dev_ops needs approval for emergency reboot of cluster nodes.</p>
                  <button 
                    onClick={() => setView('blockers')}
                    className="w-full py-1.5 border border-rose-500 text-rose-500 text-sm font-semibold hover:bg-rose-500 hover:text-on-primary transition-colors cursor-pointer"
                  >
                    Review Approval
                  </button>
               </div>
               <div className="p-4 bg-surface-container border border-outline-variant rounded-lg">
                  <div className="flex justify-between mb-2">
                    <span className="label-caps text-on-surface-variant">PENDING REVIEW</span>
                    <span className="mono-data text-on-surface-variant">5h ago</span>
                  </div>
                  <h3 className="font-semibold mb-1 text-on-surface">Asset Pipeline Failure</h3>
                  <p className="text-sm text-on-surface-variant mb-4 font-normal">SVG optimization step is failing on main branch. Blocked by @julian.</p>
                  <button 
                    onClick={() => setView('blockers')}
                    className="w-full py-1.5 border border-outline text-on-surface text-sm font-semibold hover:bg-surface-container-high transition-colors cursor-pointer"
                  >
                    View Logs
                  </button>
               </div>
            </div>
          </section>
        </div>

        <div className="col-span-12 lg:col-span-4 space-y-6">
          <section className="bg-surface-container-lowest border border-outline-variant rounded-xl flex flex-col">
            <div className="p-6 border-b border-outline-variant">
               <h2 className="text-lg font-semibold tracking-tight text-on-surface">Recent Activity</h2>
            </div>
            <div className="p-6 space-y-6">
              <ActivityItem icon={<Terminal size={14} className="text-secondary" />} title={<p className="text-on-surface"><b>Sarah Connor</b> mentioned you in <span className="text-secondary font-medium">#design-systems</span></p>} subtitle="Hey @julian, can you check the spacing on the new cards?" time="12:45 PM" />
              <ActivityItem icon={<CheckCircle2 size={14} className="text-on-surface-variant" />} title={<p className="text-on-surface"><b>Team Alpha</b> completed <span>Sprint 42 Planning</span></p>} time="10:20 AM" />
              <ActivityItem icon={<AlertCircle size={14} className="text-rose-500" />} title={<p className="text-on-surface"><b>Blocker Created</b> by Marcus in <span>Backend v2</span></p>} time="Yesterday" />
            </div>
            <button 
              onClick={() => setView('analytics')}
              className="p-4 text-center border-t border-outline-variant label-caps text-on-surface-variant hover:bg-surface-container-low transition-colors cursor-pointer"
            >
              View Analytics
            </button>
          </section>

          <section className="bg-surface-container-lowest border border-outline-variant p-6 rounded-xl">
             <h2 className="text-lg font-semibold tracking-tight mb-4 text-on-surface">Team Focus</h2>
             <div className="space-y-4">
                <div>
                   <div className="flex justify-between text-sm mb-1">
                      <span className="text-on-surface-variant">Velocity</span>
                      <span className="font-bold text-on-surface">88%</span>
                   </div>
                   <div className="w-full bg-surface-container h-1 rounded-full overflow-hidden">
                      <div className="bg-primary h-full w-[88%]" />
                   </div>
                </div>
                <div>
                   <div className="flex justify-between text-sm mb-1">
                      <span className="text-on-surface-variant">Focus Score</span>
                      <span className="font-bold text-secondary">High</span>
                   </div>
                   <div className="flex gap-1 h-3">
                      {[1, 1, 1, 1, 0].map((v, i) => (
                        <div key={i} className={cn("flex-1 rounded-sm", v ? "bg-secondary" : "bg-surface-container")} />
                      ))}
                   </div>
                </div>
             </div>
          </section>
        </div>
      </div>
    </div>
  );
};
