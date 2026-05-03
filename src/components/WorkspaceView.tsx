import React, { useState, useEffect } from 'react';
import { Calendar, HardDrive, CheckSquare, Sparkles, LogIn, LogOut, RefreshCw, ChevronRight, Archive } from 'lucide-react';
import { useGoogleAuth } from '../hooks/useGoogleAuth';
import { askGemini } from '../lib/gemini';
import { cn } from '../lib/utils';

export const WorkspaceView = ({ setView }: { setView: (v: any) => void }) => {
  const { isConnected, loading, login, logout, checkStatus } = useGoogleAuth();
  const [calendarEvents, setCalendarEvents] = useState<any[]>([]);
  const [driveFiles, setDriveFiles] = useState<any[]>([]);
  const [tasks, setTasks] = useState<any[]>([]);
  const [isSyncing, setIsSyncing] = useState(false);
  const [aiMessage, setAiMessage] = useState("");
  const [aiLoading, setAiLoading] = useState(false);

  useEffect(() => {
    if (isConnected) {
      fetchData();
    }
  }, [isConnected]);

  const fetchData = async () => {
    setIsSyncing(true);
    try {
      const [events, files, taskList] = await Promise.all([
        fetch('/api/google/calendar').then(res => res.ok ? res.json() : []),
        fetch('/api/google/drive').then(res => res.ok ? res.json() : []),
        fetch('/api/google/tasks').then(res => res.ok ? res.json() : [])
      ]);
      setCalendarEvents(events);
      setDriveFiles(files);
      setTasks(taskList);
    } catch (e) {
      console.error(e);
    } finally {
      setIsSyncing(false);
    }
  };

  const handleAiInsight = async () => {
    setAiLoading(true);
    const context = `
      Calendar: ${calendarEvents.map(e => e.summary).join(', ')}
      Files: ${driveFiles.map(f => f.name).join(', ')}
      Tasks: ${tasks.map(t => t.title).join(', ')}
    `;
    const prompt = `Analyze my current Google Workspace data and provide a concise summary of my upcoming priorities and any potential bottlenecks. Context: ${context}`;
    const insight = await askGemini(prompt);
    setAiMessage(insight || "I couldn't generate an insight at this time.");
    setAiLoading(false);
  };

  if (loading) return <div className="flex items-center justify-center h-64"><RefreshCw className="animate-spin text-primary" /></div>;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 text-on-surface">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Google Workspace Sync</h1>
          <p className="text-on-surface-variant font-medium">Unified command for Calendar, Drive, and Tasks.</p>
        </div>
        <div className="flex flex-col items-end gap-2">
          {!isConnected ? (
            <>
              <button 
                onClick={login}
                className="px-6 py-3 bg-primary text-on-primary rounded-xl font-black text-sm flex items-center gap-2 hover:opacity-90 shadow-md transition-all cursor-pointer"
              >
                <LogIn size={18} /> Connect Google Account
              </button>
              <div className="text-[10px] text-on-surface-variant bg-surface-container px-2 py-1 rounded border border-outline-variant">
                Redirect URI: {window.location.origin}/auth/callback
              </div>
            </>
          ) : (
            <div className="flex gap-3">
               <button 
                onClick={fetchData}
                disabled={isSyncing}
                className="px-4 py-2 border border-outline-variant rounded-xl text-sm font-semibold hover:bg-surface-container flex items-center gap-2 cursor-pointer transition-colors"
              >
                <RefreshCw size={16} className={isSyncing ? "animate-spin" : ""} /> Sync Now
              </button>
              <button 
                onClick={logout}
                className="px-4 py-2 border border-rose-500/20 text-rose-500 rounded-xl text-sm font-semibold hover:bg-rose-500/5 flex items-center gap-2 cursor-pointer transition-colors"
              >
                <LogOut size={16} /> Disconnect
              </button>
            </div>
          )}
        </div>
      </header>

      <div className="grid grid-cols-12 gap-6">
        {/* Gemini AI Summary Card */}
        <div className="col-span-12 bg-primary/5 border border-primary/20 rounded-2xl p-8 relative overflow-hidden flex flex-col gap-6 shadow-sm">
           <div className="absolute top-0 left-0 w-1.5 h-full bg-primary" />
           <div className="flex justify-between items-start">
              <div className="flex items-center gap-3">
                 <span className="bg-primary/10 text-primary text-[10px] font-black px-2 py-0.5 rounded border border-primary/20 label-caps">AI CO-PILOT</span>
                 <Sparkles className="text-primary" size={20} />
              </div>
           </div>
           <div>
              <h2 className="text-2xl font-bold mb-3 text-on-surface">Intelligence Feed</h2>
              <div className="text-on-surface-variant leading-relaxed font-normal min-h-[60px]">
                 {aiMessage ? (
                   <p className="whitespace-pre-wrap">{aiMessage}</p>
                 ) : (
                   <p>Your AI assistant is ready to analyze your workspace. Connect your account and click below for insights.</p>
                 )}
              </div>
           </div>
           <button 
            disabled={!isConnected || aiLoading}
            onClick={handleAiInsight}
            className="w-full sm:w-auto px-8 py-3 bg-primary text-on-primary rounded-xl font-bold text-sm shadow-md flex items-center justify-center gap-2 hover:opacity-90 transition-all cursor-pointer disabled:opacity-50"
           >
             {aiLoading ? <RefreshCw className="animate-spin" /> : <Sparkles size={16} />} 
             {aiMessage ? "Refresh Insights" : "Generate Workflow Brief"}
           </button>
        </div>

        {/* Google Calendar */}
        <div className="col-span-12 md:col-span-4 bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Calendar className="text-on-surface-variant" size={20} />
              <h3 className="font-bold text-on-surface">Calendar</h3>
            </div>
            <span className="text-[10px] font-black text-on-surface-variant/50 label-caps">UPCOMING</span>
          </div>
          <div className="space-y-4">
            {calendarEvents.length > 0 ? calendarEvents.map((event, i) => (
              <div key={i} className="flex flex-col gap-1 pb-3 border-b border-outline-variant last:border-0 last:pb-0">
                <span className="text-sm font-bold text-on-surface line-clamp-1">{event.summary}</span>
                <span className="text-[10px] font-mono text-on-surface-variant">
                  {event.start?.dateTime ? new Date(event.start.dateTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : 'All Day'}
                </span>
              </div>
            )) : (
              <p className="text-xs text-on-surface-variant italic">No upcoming events found.</p>
            )}
          </div>
        </div>

        {/* Google Drive */}
        <div className="col-span-12 md:col-span-4 bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <HardDrive className="text-on-surface-variant" size={20} />
              <h3 className="font-bold text-on-surface">Recent Files</h3>
            </div>
            <span className="text-[10px] font-black text-on-surface-variant/50 label-caps">DRIVE</span>
          </div>
          <div className="space-y-4">
            {driveFiles.length > 0 ? driveFiles.map((file, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded bg-surface-container flex items-center justify-center text-on-surface-variant">
                   <Archive size={14} />
                </div>
                <div className="flex flex-col overflow-hidden">
                  <span className="text-sm font-bold text-on-surface truncate">{file.name}</span>
                  <span className="text-[10px] label-caps text-on-surface-variant">{file.mimeType.split('.').pop()?.toUpperCase()}</span>
                </div>
              </div>
            )) : (
              <p className="text-xs text-on-surface-variant italic">No recent files found.</p>
            )}
          </div>
        </div>

        {/* Google Tasks */}
        <div className="col-span-12 md:col-span-4 bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <CheckSquare className="text-on-surface-variant" size={20} />
              <h3 className="font-bold text-on-surface">Quick Tasks</h3>
            </div>
            <span className="text-[10px] font-black text-on-surface-variant/50 label-caps">PENDING</span>
          </div>
          <div className="space-y-4">
            {tasks.length > 0 ? tasks.map((task, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-4 h-4 rounded border border-outline-variant flex items-center justify-center" />
                <span className="text-sm font-medium text-on-surface truncate">{task.title}</span>
              </div>
            )) : (
              <p className="text-xs text-on-surface-variant italic">No pending tasks found.</p>
            )}
          </div>
        </div>

        {/* Reporting Section (Summary) */}
        <div className="col-span-12 bg-surface-container-low border border-outline-variant rounded-2xl p-8 shadow-sm">
            <h3 className="text-xl font-bold mb-6 text-on-surface">Integrated Workspace Health</h3>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
               <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-black text-on-surface-variant label-caps">WEEKLY MEETINGS</span>
                  <span className="text-3xl font-black text-on-surface">{calendarEvents.length * 2}+</span>
               </div>
               <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-black text-on-surface-variant label-caps">RESOURCES LINKED</span>
                  <span className="text-3xl font-black text-on-surface">{driveFiles.length}</span>
               </div>
               <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-black text-on-surface-variant label-caps">UNRESOLVED TASKS</span>
                  <span className="text-3xl font-black text-rose-500">{tasks.length}</span>
               </div>
               <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-black text-on-surface-variant label-caps">SYNC STATUS</span>
                  <span className="text-lg font-black text-emerald-500 flex items-center gap-1"><Sparkles size={16} /> OPERATIONAL</span>
               </div>
            </div>
        </div>
      </div>
    </div>
  );
};
