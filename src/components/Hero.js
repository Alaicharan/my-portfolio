import React from 'react';

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center relative px-6 text-center">
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900/90 via-blue-900/70 to-cyan-900/50"></div>
      
      {/* Content */}
      <div className="relative z-10">
        <h1 className="text-6xl md:text-7xl font-extrabold mb-6 bg-gradient-to-r from-cyan-400 via-blue-400 to-teal-400 bg-clip-text text-transparent">
          Hello, I'm Alaicharan
        </h1>
        <p className="text-xl md:text-2xl max-w-3xl text-gray-200 mb-8 leading-relaxed">
          AI/ML Enthusiast & Full-Stack Developer crafting intelligent solutions and innovative web experiences.
        </p>
        
        {/* Glowing Button */}
        <button className="btn-3d px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-full hover:from-cyan-400 hover:to-blue-400 transition-all duration-300 shadow-lg shadow-cyan-500/30 hover:shadow-cyan-400/50">
          Get In Touch
        </button>
      </div>
      
      {/* Floating 3D Elements */}
      <div className="absolute top-20 left-10 w-6 h-6 bg-cyan-400 rounded-full opacity-70 float-animation glow-pulse"></div>
      <div className="absolute top-40 right-20 w-4 h-4 bg-blue-400 rounded-full opacity-50 float-animation" style={{animationDelay: '1s'}}></div>
      <div className="absolute bottom-40 left-20 w-5 h-5 bg-teal-400 rounded-full opacity-60 float-animation" style={{animationDelay: '2s'}}></div>
      <div className="absolute top-60 left-1/4 w-3 h-3 bg-cyan-300 rounded-full opacity-40 float-animation" style={{animationDelay: '3s'}}></div>
      <div className="absolute bottom-60 right-1/4 w-4 h-4 bg-blue-300 rounded-full opacity-50 float-animation" style={{animationDelay: '4s'}}></div>
    </section>
  );
}
