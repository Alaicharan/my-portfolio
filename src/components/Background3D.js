import React from 'react';

export default function Background3D() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Grid Pattern Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-blue-900 to-black">
        {/* Animated Grid */}
        <div className="absolute inset-0 opacity-20">
          <div className="grid-pattern"></div>
        </div>
        
        {/* Floating Lines */}
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-px h-20 bg-cyan-400 opacity-30 animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                transform: `rotate(${Math.random() * 360}deg)`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 3}s`
              }}
            />
          ))}
        </div>
      </div>

      {/* 3D Wireframe Globe */}
      <div className="absolute top-1/2 right-1/4 transform -translate-y-1/2">
        <div className="wireframe-globe">
          <div className="globe-container">
            {/* Outer Ring */}
            <div className="ring ring-1"></div>
            <div className="ring ring-2"></div>
            <div className="ring ring-3"></div>
            
            {/* Inner Structure */}
            <div className="inner-structure">
              <div className="line line-1"></div>
              <div className="line line-2"></div>
              <div className="line line-3"></div>
              <div className="line line-4"></div>
            </div>
            
            {/* Glow Effect */}
            <div className="glow-effect"></div>
          </div>
        </div>
      </div>

      {/* Additional Glow Effects */}
      <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-cyan-400 rounded-full opacity-10 blur-3xl animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/3 w-24 h-24 bg-blue-400 rounded-full opacity-15 blur-2xl animate-pulse" style={{animationDelay: '1s'}}></div>
    </div>
  );
}
