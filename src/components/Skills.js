import React from 'react';

const skills = [
  { name: 'Python', level: 90 },
  { name: 'Machine Learning', level: 85 },
  { name: 'React', level: 80 },
  { name: 'Node.js', level: 75 },
  { name: 'Tailwind CSS', level: 70 },
];

export default function Skills() {
  return (
    <section className="max-w-4xl mx-auto p-8 my-10 relative z-10">
      <h2 className="text-4xl mb-8 font-semibold text-center text-white glow-pulse">Skills</h2>
      <div className="card-3d bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-cyan-500/20">
        {skills.map((skill, index) => (
          <div key={skill.name} className={`skill-card mb-6 p-4 rounded-xl bg-slate-700/30 border border-cyan-500/10 hover:border-cyan-400/30 transition-all duration-300`} style={{animationDelay: `${index * 0.1}s`}}>
            <div className="flex justify-between mb-3">
              <span className="text-gray-200 font-medium text-lg">{skill.name}</span>
              <span className="text-cyan-400 font-semibold text-lg">{skill.level}%</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-4 overflow-hidden relative">
              <div
                className="bg-gradient-to-r from-cyan-500 to-blue-500 h-4 rounded-full transition-all duration-1000 shadow-lg shadow-cyan-500/30 relative overflow-hidden"
                style={{ width: `${skill.level}%` }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse"></div>
              </div>
            </div>
            <div className="mt-2 text-sm text-gray-300">
              {skill.level >= 90 ? 'Expert' : skill.level >= 70 ? 'Advanced' : skill.level >= 50 ? 'Intermediate' : 'Beginner'}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
