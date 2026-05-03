import React from 'react';
import { ChevronRight, Zap, MoreHorizontal } from 'lucide-react';
import { ResolutionItem, OutlookCard } from './SharedComponents';
import { cn } from '../lib/utils';
import { ViewType } from '../types';

interface BlockersViewProps {
  setView: (v: ViewType) => void;
}

export const BlockersView = ({ setView }: BlockersViewProps) => {
  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-2 duration-300">
       <header className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6">
          <div>
             <h1 className="text-3xl font-bold tracking-tight mb-2 text-on-surface">Active Bottlenecks</h1>
             <p className="text-on-surface-variant max-w-lg font-medium">Technical and operational dependencies currently impeding development cycles.</p>
          </div>
          <div className="flex gap-4 w-full sm:w-auto">
             <div className="flex-1 sm:flex-none bg-surface-container-lowest border border-outline-variant px-6 py-3 rounded-xl flex flex-col min-w-[120px] shadow-sm">
                <span className="label-caps font-bold text-on-surface-variant text-[10px]">CRITICAL</span>
                <span className="text-3xl font-black text-rose-500">04</span>
             </div>
             <div className="flex-1 sm:flex-none bg-surface-container-lowest border border-outline-variant px-6 py-3 rounded-xl flex flex-col min-w-[120px] shadow-sm">
                <span className="label-caps font-bold text-on-surface-variant text-[10px]">AVG TIME</span>
                <span className="text-3xl font-black text-on-surface">1.8d</span>
             </div>
          </div>
       </header>

       <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 lg:col-span-8 bg-surface-container-lowest border border-outline-variant rounded-2xl p-8 relative overflow-hidden flex flex-col gap-6 shadow-sm">
             <div className="absolute top-0 left-0 w-1.5 h-full bg-rose-500" />
             <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                   <span className="bg-rose-500/10 text-rose-500 text-[10px] font-black px-2 py-0.5 rounded border border-rose-500/20 label-caps">CRITICAL PATH</span>
                   <span className="mono-data text-on-surface-variant font-bold">BLOCK-742</span>
                </div>
                <span className="text-xs text-on-surface-variant font-medium">Opened 4h ago</span>
             </div>
             <div>
                <h2 className="text-2xl font-bold mb-3 text-on-surface">Auth Gateway Latency Spike</h2>
                <p className="text-on-surface-variant leading-relaxed font-normal">Infrastructure team reports sporadic timeouts on regional ingress nodes. Affecting roughly 14% of North American login requests. Production deployment is stalled until resolved.</p>
             </div>
             <div className="bg-secondary/5 rounded-xl p-6 border-l-4 border-secondary border border-secondary/10">
                <div className="flex items-center gap-2 mb-2">
                   <Zap size={16} className="text-secondary" />
                   <span className="label-caps font-black text-secondary tracking-wider text-[10px]">OS STATUS SUMMARY</span>
                </div>
                <p className="text-sm italic text-on-surface font-medium leading-relaxed">"Root cause identified as outdated DNS TTL settings on the staging bypass. Resolver logic is currently being re-indexed. High confidence for resolution within 2 hours."</p>
             </div>
             <div className="flex flex-col sm:flex-row justify-between items-center pt-6 border-t border-outline-variant gap-6">
                <div className="flex items-center gap-4 w-full sm:w-auto">
                   <div className="w-10 h-10 rounded-full bg-surface-container overflow-hidden border border-outline-variant">
                      <img src="https://i.pravatar.cc/100?img=12" className="w-full h-full object-cover" />
                   </div>
                   <div>
                      <p className="label-caps font-bold text-on-surface-variant text-[10px]">ON POINT</p>
                      <p className="font-black text-sm text-on-surface">Marcus Chen</p>
                   </div>
                </div>
                <div className="flex gap-3 w-full sm:w-auto">
                   <button 
                    onClick={() => alert('Update request sent to Marcus.')}
                    className="flex-1 sm:flex-none px-6 py-2 border border-outline-variant rounded-xl text-sm font-semibold hover:bg-surface-container transition-all cursor-pointer text-on-surface"
                   >
                     Request Update
                   </button>
                   <button 
                    onClick={() => alert('Blocker marked as resolved.')}
                    className="flex-1 sm:flex-none px-6 py-2 bg-primary text-on-primary rounded-xl text-sm font-black hover:opacity-90 transition-all cursor-pointer shadow-sm"
                   >
                     Mark as Resolved
                   </button>
                </div>
             </div>
          </div>

          <div className="col-span-12 lg:col-span-4 space-y-6">
             <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 flex flex-col gap-4 shadow-sm">
                <div className="flex justify-between items-start">
                   <div className="flex items-center gap-3">
                      <span className="bg-amber-500/10 text-amber-600 text-[10px] font-black px-2 py-0.5 rounded border border-amber-500/20 label-caps">WARNING</span>
                      <span className="mono-data text-on-surface-variant font-bold">BLOCK-901</span>
                   </div>
                   <button className="text-on-surface-variant/40 hover:text-on-surface cursor-pointer transition-colors"><MoreHorizontal size={18} /></button>
                </div>
                <h3 className="text-lg font-bold text-on-surface">Missing Assets: Checkout UI</h3>
                <p className="text-xs text-on-surface-variant font-medium leading-relaxed">Design team hasn't finalized the updated SVG icons for the crypto-payment gateway integration.</p>
                <div className="mt-4 pt-4 flex items-center justify-between border-t border-outline-variant">
                   <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-surface-container overflow-hidden border border-outline-variant"><img src="https://i.pravatar.cc/100?img=44" className="w-full h-full object-cover" /></div>
                      <span className="text-xs font-bold text-on-surface">Sarah Jenkins</span>
                   </div>
                   <button 
                    onClick={() => setView('analytics')}
                    className="text-secondary text-[10px] font-black label-caps hover:underline cursor-pointer"
                   >
                    DEEP DIVE
                   </button>
                </div>
             </div>

             <div className="bg-primary text-on-primary rounded-2xl p-6 flex flex-col h-[280px] shadow-lg">
                <h3 className="text-lg font-black mb-6 tracking-tight text-on-primary">Recent Resolutions</h3>
                <div className="space-y-6 flex-1">
                   <ResolutionItem title="Database Migration v2.1" sub="Resolved by Marcus Chen • 2h ago" />
                   <ResolutionItem title="Apple Pay Entitlements" sub="Resolved by Sarah Jenkins • 5h ago" />
                   <ResolutionItem title="Webfont Flicker (Safari)" sub="Resolved by Alex Rivera • 1d ago" />
                </div>
                <button 
                  onClick={() => alert('Opening archives...')}
                  className="flex items-center gap-2 text-[10px] font-black label-caps text-on-primary/60 hover:text-on-primary transition-all cursor-pointer mt-4"
                >
                   VIEW ALL ARCHIVES <ChevronRight size={12} />
                </button>
             </div>
          </div>

          <div className="col-span-12 bg-surface-container-lowest border border-outline-variant rounded-2xl p-8 mt-4 shadow-sm">
             <div className="flex justify-between items-center mb-8">
                <div>
                   <h3 className="text-lg font-bold text-on-surface">Stakeholder Outlook</h3>
                   <p className="text-sm text-on-surface-variant font-medium">Aggregated risk assessment for the current sprint cycle.</p>
                </div>
                <div className="flex -space-x-2">
                   {[7, 8, 9].map(i => (
                      <div key={i} className="w-8 h-8 rounded-full border-2 border-surface-container bg-surface-container overflow-hidden shadow-xs"><img src={`https://i.pravatar.cc/100?img=${30+i}`} className="w-full h-full object-cover" /></div>
                   ))}
                   <div className="w-8 h-8 rounded-full border-2 border-surface-container bg-primary flex items-center justify-center text-[10px] font-black text-on-primary">+4</div>
                </div>
             </div>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <OutlookCard status="High Impact" color="rose" title="Infrastructure Reliability" detail="2 critical blockers currently stalling 3 workstreams." />
                <OutlookCard status="Low Impact" color="emerald" title="UI/UX Polishing" detail="1 warning blocker; non-blocking for core functionality." />
                <OutlookCard status="Moderate" color="amber" title="Feature Dependencies" detail="SAML sync issue affecting customer onboarding timeline." />
             </div>
          </div>
       </div>
    </div>
  );
};
