import React, { forwardRef } from 'react';

interface EarthProps {
  className?: string;
}

export const Earth = forwardRef<HTMLDivElement, EarthProps>(({ className }, ref) => {
  return (
    <div 
      ref={ref}
      className={`relative w-[120vw] h-[120vw] md:w-[80vw] md:h-[80vw] lg:w-[60vw] lg:h-[60vw] rounded-full overflow-hidden shadow-[0_0_100px_rgba(0,163,255,0.3)] ${className}`}
      style={{
        background: 'radial-gradient(circle at 30% 30%, #4facfe 0%, #00f2fe 100%)',
      }}
    >
      {/* Texture Overlay - Simplified representation of continents */}
      <div className="absolute inset-0 opacity-40 mix-blend-overlay animate-pulse">
        <div className="absolute top-1/4 left-1/4 w-1/3 h-1/4 bg-green-800 rounded-full blur-xl transform rotate-12"></div>
        <div className="absolute top-1/2 left-1/2 w-1/4 h-1/3 bg-green-900 rounded-full blur-2xl transform -rotate-45"></div>
        <div className="absolute bottom-1/4 right-1/4 w-1/2 h-1/4 bg-green-700 rounded-full blur-3xl"></div>
      </div>
      
      {/* Atmosphere Glow */}
      <div className="absolute inset-0 border-[20px] border-blue-400/20 rounded-full blur-md"></div>
      <div className="absolute inset-0 border-[40px] border-blue-500/10 rounded-full blur-xl"></div>
    </div>
  );
});

Earth.displayName = 'Earth';
