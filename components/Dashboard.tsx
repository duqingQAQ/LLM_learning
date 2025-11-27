import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { Stage, ProgressState } from '../types';
import { roadmapData } from '../data/roadmapData';

interface DashboardProps {
  progress: ProgressState;
}

const Dashboard: React.FC<DashboardProps> = ({ progress }) => {
  // Calculate completion % per stage
  const barData = roadmapData.map(stage => {
    const total = stage.projects.length;
    const completed = stage.projects.filter(p => progress[p.id]).length;
    const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);
    return {
      name: `S${stage.id}`,
      fullTitle: stage.title,
      completion: percentage,
      projectsCompleted: completed,
      projectsTotal: total
    };
  });

  // Calculate generic skill stats based on stages
  // Stage 0-1: Foundations
  // Stage 2-3: Engineering
  // Stage 4-6: Advanced/Research
  const getProgress = (ids: number[]) => {
      let total = 0;
      let completed = 0;
      ids.forEach(id => {
          const stage = roadmapData.find(s => s.id === id);
          if(stage) {
            total += stage.projects.length;
            completed += stage.projects.filter(p => progress[p.id]).length;
          }
      });
      return total === 0 ? 0 : Math.round((completed / total) * 100);
  }

  const radarData = [
    { subject: 'Foundation', A: getProgress([0, 1]), fullMark: 100 },
    { subject: 'Pre-training', A: getProgress([2]), fullMark: 100 },
    { subject: 'Fine-tuning', A: getProgress([3]), fullMark: 100 },
    { subject: 'Inference', A: getProgress([4]), fullMark: 100 },
    { subject: 'Evaluation', A: getProgress([5]), fullMark: 100 },
    { subject: 'Research', A: getProgress([6]), fullMark: 100 },
  ];

  return (
    <div className="h-full overflow-y-auto p-6 bg-slate-900/50 backdrop-blur-sm">
      <h2 className="text-3xl font-bold text-white mb-8">Progress Dashboard</h2>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {/* Bar Chart: Stage Completion */}
        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 shadow-xl">
          <h3 className="text-lg font-semibold text-slate-200 mb-6">Stage Completion (%)</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData}>
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} unit="%" />
                <Tooltip 
                  cursor={{fill: '#334155', opacity: 0.4}}
                  contentStyle={{ backgroundColor: '#1e293b', borderColor: '#475569', color: '#f8fafc' }}
                  itemStyle={{ color: '#818cf8' }}
                />
                <Bar dataKey="completion" radius={[4, 4, 0, 0]}>
                  {barData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.completion === 100 ? '#10b981' : '#6366f1'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Radar Chart: Skill Balance */}
        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 shadow-xl">
          <h3 className="text-lg font-semibold text-slate-200 mb-6">Skill Analysis</h3>
          <div className="h-[300px]">
             <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                  <PolarGrid stroke="#475569" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                  <Radar
                    name="Skill Level"
                    dataKey="A"
                    stroke="#2dd4bf"
                    strokeWidth={2}
                    fill="#2dd4bf"
                    fillOpacity={0.4}
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', borderColor: '#475569', color: '#f8fafc' }} 
                  />
                </RadarChart>
             </ResponsiveContainer>
          </div>
        </div>
      </div>
      
      {/* Summary Stats */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
             <div className="text-slate-400 text-sm font-medium uppercase tracking-wider">Total Projects</div>
             <div className="text-3xl font-bold text-white mt-2">
                 {Object.keys(progress).length} / {roadmapData.reduce((acc, s) => acc + s.projects.length, 0)}
             </div>
         </div>
         <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
             <div className="text-slate-400 text-sm font-medium uppercase tracking-wider">Stages Started</div>
             <div className="text-3xl font-bold text-white mt-2">
                 {roadmapData.filter(s => s.projects.some(p => progress[p.id])).length} / {roadmapData.length}
             </div>
         </div>
         <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
             <div className="text-slate-400 text-sm font-medium uppercase tracking-wider">Estimated Time Remaining</div>
             <div className="text-3xl font-bold text-white mt-2">
                ~12 Months
             </div>
         </div>
      </div>
    </div>
  );
};

export default Dashboard;