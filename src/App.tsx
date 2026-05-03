import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from './lib/firebase';
import { TopBar } from './components/TopBar';
import { Sidebar } from './components/Sidebar';
import { DashboardView } from './components/DashboardView';
import { BoardView } from './components/BoardView';
import { TaskDetailView } from './components/TaskDetailView';
import { BlockersView } from './components/BlockersView';
import { AnalyticsView } from './components/AnalyticsView';
import { WorkspaceView } from './components/WorkspaceView';
import { LoginView } from './components/LoginView';
import { ViewType } from './types';

export default function App() {
  const [view, setView] = useState<ViewType>('dashboard');
  const [user, loading] = useAuthState(auth);

  if (loading) {
    return <div className="min-h-screen bg-surface flex items-center justify-center font-black text-primary animate-pulse">BOOTING OS...</div>;
  }

  if (!user) {
    return <LoginView />;
  }

  return (
    <div className="min-h-screen bg-surface selection:bg-primary/10 selection:text-primary">
      <TopBar currentView={view} setView={setView} />
      <Sidebar currentView={view} setView={setView} />
      
      <main className="md:ml-64 pt-14 min-h-screen">
        <div className="max-w-7xl mx-auto p-4 sm:p-8 lg:p-12 overflow-x-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={view}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              <ViewContent view={view} setView={setView} />
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

const ViewContent = ({ view, setView }: { view: ViewType, setView: (v: ViewType) => void }) => {
  switch (view) {
    case 'dashboard': return <DashboardView setView={setView} />;
    case 'board': return <BoardView setView={setView} />;
    case 'tasks': return <TaskDetailView setView={setView} />;
    case 'blockers': return <BlockersView setView={setView} />;
    case 'analytics': return <AnalyticsView setView={setView} />;
    case 'workspace': return <WorkspaceView setView={setView} />;
    default: return <DashboardView setView={setView} />;
  }
}
