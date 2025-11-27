import React, { useState, useEffect } from 'react';
import { roadmapData } from './data/roadmapData';
import StageDetail from './components/StageDetail';
import Dashboard from './components/Dashboard';
import AIChat from './components/AIChat';
import { ProgressState } from './types';
import { LayoutDashboard, GraduationCap, ChevronRight, Menu } from 'lucide-react';

const App: React.FC = () => {
  const [activeStageId, setActiveStageId] = useState<number | 'dashboard'>('dashboard');
  const [progress, setProgress] = useState<ProgressState>({});
  const [isSidebarOpen, setSidebarOpen] = useState(true); // Default open on desktop

  // Load progress from local storage
  useEffect(() => {
    const saved = localStorage.getItem('llm-roadmap-progress');
    if (saved) {
      try {
        setProgress(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse progress", e);
      }
    }
  }, []);

  const handleToggleProject = (projectId: string) => {
    setProgress(prev => {
      const next = { ...prev, [projectId]: !prev[projectId] };
      localStorage.setItem('llm-roadmap-progress', JSON.stringify(next));
      return next;
    });
  };

  const activeStageData = roadmapData.find(s => s.id === activeStageId);

  return (
    <div className="flex h-screen bg-slate-950 overflow-hidden text-slate-200">
      
      {/* Mobile Sidebar Overlay */}
      <div 
        className={`fixed inset-0 bg-black/50 z-20 md:hidden transition-opacity ${isSidebarOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setSidebarOpen(false)}
      />

      {/* Sidebar Navigation */}
      <aside 
        className={`fixed md:relative z-30 w-72 h-full bg-slate-900 border-r border-slate-800 transform transition-transform duration-300 ease-in-out ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0 md:w-20 lg:w-72'
        }`}
      >
        <div className="h-full flex flex-col">
          {/* Logo / Header */}
          <div className="p-6 border-b border-slate-800 flex items-center gap-3">
             <div className="bg-indigo-600 p-2 rounded-lg">
                <GraduationCap className="text-white" size={24} />
             </div>
             <div className="md:hidden lg:block">
               <h1 className="font-bold text-white leading-tight">LLM Dev<br/><span className="text-indigo-400 font-normal text-sm">Roadmap</span></h1>
             </div>
          </div>

          {/* Navigation Items */}
          <nav className="flex-1 overflow-y-auto py-4">
             <button
                onClick={() => { setActiveStageId('dashboard'); setSidebarOpen(false); }}
                className={`w-full flex items-center gap-4 px-6 py-4 transition-colors ${
                  activeStageId === 'dashboard' 
                    ? 'bg-indigo-600/10 border-r-2 border-indigo-500 text-indigo-400' 
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
             >
                <LayoutDashboard size={20} className="flex-shrink-0" />
                <span className="font-medium md:hidden lg:inline">Dashboard</span>
             </button>

             <div className="px-6 py-4 md:hidden lg:block">
               <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Phases</p>
             </div>

             <div className="space-y-1">
               {roadmapData.map((stage) => {
                 // Calculate progress for this stage
                 const completedCount = stage.projects.filter(p => progress[p.id]).length;
                 const totalCount = stage.projects.length;
                 const isComplete = totalCount > 0 && completedCount === totalCount;

                 return (
                   <button
                     key={stage.id}
                     onClick={() => { setActiveStageId(stage.id); setSidebarOpen(false); }}
                     className={`w-full flex items-center gap-4 px-6 py-3 transition-colors group ${
                       activeStageId === stage.id
                         ? 'bg-slate-800 text-white'
                         : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                     }`}
                   >
                      <div className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-[10px] font-bold ${
                        isComplete 
                          ? 'border-emerald-500 bg-emerald-500/20 text-emerald-400' 
                          : activeStageId === stage.id 
                            ? 'border-indigo-400 bg-indigo-400 text-white' 
                            : 'border-slate-600 bg-slate-800 text-slate-400'
                      }`}>
                        {stage.id}
                      </div>
                      <div className="text-left md:hidden lg:block truncate">
                        <span className="block text-sm font-medium truncate">{stage.title}</span>
                      </div>
                      {activeStageId === stage.id && (
                        <ChevronRight size={16} className="ml-auto text-indigo-400 md:hidden lg:block" />
                      )}
                   </button>
                 );
               })}
             </div>
          </nav>

          {/* User Status Bottom */}
          <div className="p-4 border-t border-slate-800 md:hidden lg:block">
            <div className="bg-slate-800 rounded-lg p-3">
              <p className="text-xs text-slate-400 mb-1">Total Progress</p>
              <div className="w-full bg-slate-700 h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-indigo-500 h-full transition-all duration-500" 
                  style={{ width: `${(Object.keys(progress).length / roadmapData.reduce((a,b) => a + b.projects.length, 0)) * 100}%` }} 
                />
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-full overflow-hidden bg-gradient-to-br from-slate-900 to-slate-950 relative">
        {/* Mobile Header */}
        <div className="md:hidden flex items-center p-4 border-b border-slate-800 bg-slate-900/80 backdrop-blur">
          <button onClick={() => setSidebarOpen(true)} className="text-slate-300">
            <Menu size={24} />
          </button>
          <span className="ml-4 font-semibold text-white">
            {activeStageId === 'dashboard' ? 'Dashboard' : `Stage ${activeStageId}`}
          </span>
        </div>

        {/* Dynamic Content */}
        {activeStageId === 'dashboard' ? (
          <Dashboard progress={progress} />
        ) : activeStageData ? (
          <StageDetail 
            stage={activeStageData} 
            progress={progress} 
            onToggleProject={handleToggleProject} 
          />
        ) : (
          <div className="p-8 text-center text-slate-500">Select a stage</div>
        )}

        {/* AI Chat Assistant */}
        <AIChat context={activeStageData ? `${activeStageData.title}: ${activeStageData.description}` : 'General Roadmap Dashboard'} />
      </main>
    </div>
  );
};

export default App;