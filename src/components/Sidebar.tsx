import React from 'react';
import { 
  LayoutDashboard, 
  Columns3, 
  ClipboardList, 
  AlertCircle, 
  BarChart3, 
  Plus, 
  HelpCircle, 
  Archive,
  LogOut
} from 'lucide-react';
import { auth } from '../lib/firebase';
import { signOut } from 'firebase/auth';
import { cn } from '../lib/utils';
import { ViewType } from '../types';

interface SidebarProps {
  currentView: ViewType;
  setView: (v: ViewType) => void;
}

export const Sidebar = ({ currentView, setView }: SidebarProps) => {
  const user = auth.currentUser;
  const navItems = [
    { id: 'dashboard', label: 'Command Center', icon: LayoutDashboard },
    { id: 'board', label: 'Board', icon: Columns3 },
    { id: 'tasks', label: 'Tasks', icon: ClipboardList },
    { id: 'blockers', label: 'Blockers', icon: AlertCircle },
    { id: 'analytics', label: 'Team Health', icon: BarChart3 },
    { id: 'workspace', label: 'Google Workspace', icon: Archive }, // Using Archive as placeholder or import another
  ];

  return (
    <aside className="fixed left-0 top-14 h-[calc(100vh-3.5rem)] w-64 bg-surface-container-low border-r border-outline-variant flex flex-col py-4 z-40 hidden md:flex">
      <div className="px-6 mb-8">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-on-primary font-black">A</div>
          <div>
            <div className="font-black text-on-surface">Project Alpha</div>
            <div className="label-caps text-on-surface-variant text-[10px]">Engineering Team</div>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-3 space-y-1">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id as ViewType)}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2 rounded transition-all duration-150 text-sm font-medium cursor-pointer",
              currentView === item.id 
                ? "bg-surface-container-highest text-on-surface border-r-2 border-primary" 
                : "text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface"
            )}
          >
            <item.icon size={18} />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="px-3 mt-auto space-y-1">
        <div className="flex items-center gap-3 p-3 mb-2 rounded-xl bg-surface-container-high border border-outline-variant">
           <img src={user?.photoURL || "https://i.pravatar.cc/100?img=1"} className="w-8 h-8 rounded-full" alt="profile" />
           <div className="flex-1 overflow-hidden">
              <div className="text-xs font-black text-on-surface truncate">{user?.displayName || "Team Member"}</div>
              <div className="text-[10px] label-caps font-bold text-on-surface-variant/60 truncate">ENG LEAD</div>
           </div>
           <button 
            onClick={() => signOut(auth)}
            className="text-on-surface-variant hover:text-rose-500 cursor-pointer transition-colors"
           >
             <LogOut size={16} />
           </button>
        </div>
        <button 
          onClick={() => alert('Feature coming soon: Log Decision modal.')}
          className="w-full text-left flex items-center gap-3 px-3 py-2 rounded bg-primary text-on-primary mb-4 hover:opacity-90 transition-opacity cursor-pointer"
        >
          <Plus size={16} />
          <span className="text-sm font-bold">Log Decision</span>
        </button>
        <button className="w-full flex items-center gap-3 px-3 py-2 rounded text-on-surface-variant hover:bg-surface-container-high transition-all text-xs cursor-pointer">
          <HelpCircle size={16} />
          Help
        </button>
        <button className="w-full flex items-center gap-3 px-3 py-2 rounded text-on-surface-variant hover:bg-surface-container-high transition-all text-xs cursor-pointer">
          <Archive size={16} />
          Archive
        </button>
      </div>
    </aside>
  );
};
