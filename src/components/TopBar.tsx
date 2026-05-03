import React from 'react';
import { Search, Bell, Settings } from 'lucide-react';
import { auth } from '../lib/firebase';
import { cn } from '../lib/utils';
import { ViewType } from '../types';

interface TopBarProps {
  currentView: ViewType;
  setView: (v: ViewType) => void;
}

export const TopBar = ({ currentView, setView }: TopBarProps) => {
  const user = auth.currentUser;
  const navItems: { label: string; view: ViewType }[] = [
    { label: 'Dashboard', view: 'dashboard' },
    { label: 'Projects', view: 'board' },
    { label: 'Blockers', view: 'blockers' },
    { label: 'Analytics', view: 'analytics' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 h-14 bg-surface-container-lowest border-b border-outline-variant flex justify-between items-center px-6 z-50">
      <div className="flex items-center gap-8">
        <span 
          onClick={() => setView('dashboard')}
          className="text-lg font-bold tracking-tighter text-on-surface cursor-pointer"
        >
          CoordinationOS
        </span>
        <nav className="hidden md:flex gap-6 items-center">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => setView(item.view)}
              className={cn(
                "text-sm font-medium transition-colors duration-150 cursor-pointer",
                currentView === item.view ? "text-on-surface border-b-2 border-primary pb-1" : "text-on-surface-variant hover:text-on-surface"
              )}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>
      <div className="flex items-center gap-4">
        <div className="relative group hidden sm:block">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
          <input 
            type="text" 
            placeholder="Search..." 
            className="h-8 pl-9 pr-4 bg-surface-container-low border border-outline-variant rounded-md text-xs focus:outline-none focus:border-outline transition-all w-64"
          />
        </div>
        <button className="p-2 text-on-surface-variant hover:bg-surface-container-high rounded-full transition-colors cursor-pointer">
          <Bell size={18} />
        </button>
        <button className="p-2 text-on-surface-variant hover:bg-surface-container-high rounded-full transition-colors cursor-pointer">
          <Settings size={18} />
        </button>
        <div className="w-8 h-8 rounded-full border border-outline-variant bg-surface-container overflow-hidden cursor-pointer">
          <img 
            src={user?.photoURL || "https://i.pravatar.cc/100?img=1"} 
            alt="User profile" 
            className="w-full h-full object-cover"
            onError={(e) => { e.currentTarget.src = `https://ui-avatars.com/api/?name=${user?.displayName || 'User'}&background=000&color=fff`; }}
          />
        </div>
      </div>
    </header>
  );
};
