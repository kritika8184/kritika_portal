import React from 'react';
import { Github, Linkedin, Instagram, Beaker } from 'lucide-react';

export const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-12 py-12 flex justify-between items-start pointer-events-none">
      <div className="flex flex-col gap-6 pointer-events-auto">
        <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-accent hover:scale-110 transition-transform">
          <Github size={32} />
        </a>
        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-accent hover:scale-110 transition-transform">
          <Linkedin size={32} />
        </a>
        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-accent hover:scale-110 transition-transform">
          <Instagram size={32} />
        </a>
        <a href="https://behance.net" target="_blank" rel="noopener noreferrer" className="text-accent hover:scale-110 transition-transform">
          <div className="w-8 h-8 flex items-center justify-center border-2 border-accent rounded-sm font-bebas text-xs">Bē</div>
        </a>
      </div>

      <div className="pointer-events-auto">
        <button className="text-white font-bebas text-4xl tracking-widest hover:text-accent transition-colors">
          CONTACT ME
        </button>
      </div>
    </nav>
  );
};

export const BottomControls: React.FC = () => {
  return (
    <div className="fixed bottom-0 left-0 w-full z-50 px-12 py-12 flex justify-between items-end pointer-events-none">
      <div className="flex flex-col items-center gap-2 pointer-events-auto">
        <span className="font-bebas text-2xl text-white tracking-widest">PRESS</span>
        <div className="w-14 h-20 border-2 border-accent rounded-xl flex items-center justify-center text-accent">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 10 4 15 9 20"></polyline>
            <path d="M20 4v7a4 4 0 0 1-4 4H4"></path>
          </svg>
        </div>
      </div>

      <div className="flex flex-col items-center gap-2 pointer-events-auto">
        <span className="font-bebas text-2xl text-white tracking-widest">SCROLL</span>
        <div className="w-14 h-14 border-2 border-accent rounded-full flex items-center justify-center text-accent">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="7 13 12 18 17 13"></polyline>
            <polyline points="7 6 12 11 17 6"></polyline>
          </svg>
        </div>
      </div>
    </div>
  );
};
