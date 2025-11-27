import React from 'react';
import { Stage, Project, ProgressState } from '../types';
import { CheckCircle2, Circle, ExternalLink, BookOpen, Code2 } from 'lucide-react';

interface StageDetailProps {
  stage: Stage;
  progress: ProgressState;
  onToggleProject: (projectId: string) => void;
}

const StageDetail: React.FC<StageDetailProps> = ({ stage, progress, onToggleProject }) => {
  return (
    <div className="h-full overflow-y-auto p-6 md:p-8 bg-slate-900/50 backdrop-blur-sm">
      <div className="mb-8 border-b border-slate-700 pb-6">
        <div className="flex items-center gap-3 mb-2">
           <span className="text-xs font-mono text-indigo-400 bg-indigo-400/10 px-2 py-1 rounded border border-indigo-400/20">
            PHASE {stage.id}
           </span>
           <span className="text-xs font-mono text-slate-400">{stage.duration}</span>
        </div>
        <h2 className="text-3xl font-bold text-white mb-4">{stage.title}</h2>
        <p className="text-lg text-slate-300 italic mb-4">"{stage.goal}"</p>
        <p className="text-slate-400 leading-relaxed">{stage.description}</p>
      </div>

      {/* Skills & Papers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
          <h3 className="text-indigo-300 font-semibold mb-3 flex items-center gap-2">
            <Code2 size={18} /> Tech Stack & Skills
          </h3>
          <div className="flex flex-wrap gap-2">
            {stage.skills.map((skill, idx) => (
              <span key={idx} className="text-xs text-slate-300 bg-slate-700 px-2 py-1 rounded-md">
                {skill}
              </span>
            ))}
          </div>
        </div>
        <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
          <h3 className="text-emerald-300 font-semibold mb-3 flex items-center gap-2">
            <BookOpen size={18} /> Core Readings
          </h3>
          <ul className="space-y-2">
            {stage.papers.map((paper, idx) => (
              <li key={idx} className="text-sm text-slate-300 flex items-start gap-2">
                <span className="mt-1.5 w-1 h-1 bg-emerald-400 rounded-full flex-shrink-0" />
                <span>{paper}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Projects */}
      <div>
        <h3 className="text-xl font-bold text-white mb-6">Required Projects</h3>
        <div className="grid gap-4">
          {stage.projects.map((project: Project) => {
            const isCompleted = !!progress[project.id];
            
            return (
              <div 
                key={project.id}
                className={`group relative p-5 rounded-xl border transition-all duration-200 ${
                  isCompleted 
                    ? 'bg-indigo-950/20 border-indigo-500/50' 
                    : 'bg-slate-800 border-slate-700 hover:border-slate-600'
                }`}
              >
                <div className="flex justify-between items-start gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h4 className={`font-semibold text-lg ${isCompleted ? 'text-indigo-300 line-through decoration-indigo-500/50' : 'text-slate-100'}`}>
                        {project.title}
                      </h4>
                      {project.isEssential && (
                        <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 bg-amber-400/10 px-1.5 py-0.5 rounded">
                          Essential
                        </span>
                      )}
                    </div>
                    <p className="text-slate-400 text-sm mb-3">{project.description}</p>
                    
                    {project.tools && (
                      <div className="flex flex-wrap gap-2 mb-3">
                         {project.tools.map((tool, i) => (
                           <span key={i} className="text-[10px] text-slate-500 border border-slate-700 px-1 rounded">{tool}</span>
                         ))}
                      </div>
                    )}

                    <div className="flex items-center gap-4 mt-2">
                       {project.link && (
                         <a 
                           href={project.link} 
                           target="_blank" 
                           rel="noreferrer"
                           className="text-xs flex items-center gap-1 text-indigo-400 hover:text-indigo-300 transition-colors"
                         >
                           <ExternalLink size={12} /> Reference Resource
                         </a>
                       )}
                    </div>
                  </div>

                  <button 
                    onClick={() => onToggleProject(project.id)}
                    className="flex-shrink-0 text-slate-500 hover:text-indigo-400 transition-colors"
                    title={isCompleted ? "Mark as incomplete" : "Mark as complete"}
                  >
                    {isCompleted ? (
                      <CheckCircle2 size={28} className="text-indigo-500" />
                    ) : (
                      <Circle size={28} />
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default StageDetail;