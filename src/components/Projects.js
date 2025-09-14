import React from 'react';

const projects = [
  {
    title: 'AI Customer Support Chatbot',
    desc: 'A custom AI chatbot answering customer queries using OpenAI embeddings.',
    demo: 'https://your-demo-link.com',
  },
  {
    title: 'Handwritten Digit Recognition',
    desc: 'MNIST digit classification using a neural network in Python.',
    demo: 'https://your-demo-link.com',
  },
  {
    title: 'Portfolio Website',
    desc: 'This unique React + Tailwind portfolio with an embedded AI chatbot.',
    demo: 'https://your-portfolio-link.com',
  },
];

export default function Projects() {
  return (
    <section className="max-w-5xl mx-auto p-8 my-10 relative z-10">
      <h2 className="text-4xl mb-8 font-semibold text-center text-white glow-pulse">Projects</h2>
      <div className="grid md:grid-cols-3 gap-8">
        {projects.map(({ title, desc, demo }, index) => (
          <div 
            key={title} 
            className="project-card bg-slate-800/50 backdrop-blur-sm border border-cyan-500/20 rounded-xl p-6 relative group"
            style={{animationDelay: `${index * 0.2}s`}}
          >
            {/* Project Icon */}
            <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-lg mb-4 flex items-center justify-center text-white font-bold text-xl">
              {index + 1}
            </div>
            
            <h3 className="text-xl mb-3 font-semibold text-white group-hover:text-cyan-300 transition-colors duration-300">
              {title}
            </h3>
            <p className="mb-6 text-gray-300 group-hover:text-gray-200 transition-colors duration-300">
              {desc}
            </p>
            
            {/* Tech Stack Tags */}
            <div className="flex flex-wrap gap-2 mb-4">
              {['React', 'AI/ML', 'Python'].map((tech, techIndex) => (
                <span 
                  key={tech} 
                  className="px-2 py-1 bg-cyan-500/20 text-cyan-300 text-xs rounded-full border border-cyan-500/30"
                >
                  {tech}
                </span>
              ))}
            </div>
            
            <a 
              href={demo} 
              target="_blank" 
              rel="noreferrer" 
              className="btn-3d inline-flex items-center px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-medium rounded-lg hover:from-cyan-400 hover:to-blue-400 transition-all duration-300"
            >
              View Demo 
              <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
