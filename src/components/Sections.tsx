import React from 'react';

export const Hero: React.FC = () => {
  return (
    <div className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden">
      <div className="z-10 text-center px-4">
        <div className="flex flex-col items-center mb-4">
          <div className="w-full max-w-2xl h-px bg-accent/30 mb-2"></div>
          <span className="font-bebas text-accent text-xl tracking-[0.3em]">A MESSAGE FROM EARTH</span>
          <div className="w-full max-w-2xl h-px bg-accent/30 mt-2"></div>
        </div>
        
        <h1 className="hero-title font-bebas text-6xl md:text-8xl lg:text-9xl text-stroke tracking-tight leading-none mb-4">
          HELLO FELLOW GALAXY MEMBER
        </h1>
        
        <div className="flex flex-col items-center mt-4">
          <div className="w-full max-w-md h-px bg-accent/30 mb-2"></div>
          <span className="font-bebas text-accent text-xl tracking-[0.3em]">A MESSAGE FROM EARTH</span>
          <div className="w-full max-w-md h-px bg-accent/30 mt-2"></div>
        </div>

        <h2 className="hero-subtitle font-bebas text-4xl md:text-6xl text-accent mt-12 tracking-widest">
          I AM JAY
        </h2>
      </div>
    </div>
  );
};

export const WorkExperience: React.FC = () => {
  return (
    <div className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden">
      <div className="z-10 text-center px-4 max-w-4xl">
        <div className="flex flex-col items-center mb-8">
          <div className="w-48 h-px bg-accent/50 mb-2"></div>
          <h2 className="font-bebas text-5xl md:text-7xl text-accent tracking-widest">MY WORK EXPERIENCE</h2>
          <div className="w-48 h-px bg-accent/50 mt-2"></div>
        </div>

        <div className="mb-12">
          <h3 className="font-bebas text-4xl md:text-5xl text-white mb-2">MICROSOFT SDE INTERN</h3>
          <p className="font-bebas text-2xl text-white/80 tracking-widest">13TH JULY TO 14TH AUGUST 2022</p>
        </div>
      </div>
    </div>
  );
};

export const Projects: React.FC = () => {
  return (
    <div className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden">
      <div className="z-10 text-center px-4 max-w-4xl">
        <div className="flex flex-col items-center mb-8">
          <div className="w-48 h-px bg-accent/50 mb-2"></div>
          <h2 className="font-bebas text-5xl md:text-7xl text-accent tracking-widest">MY PROJECTS</h2>
          <div className="w-48 h-px bg-accent/50 mt-2"></div>
        </div>

        <div className="mb-12">
          <h3 className="font-bebas text-4xl md:text-5xl text-white mb-2">PROJECT 1 : DOC-UDI</h3>
        </div>
      </div>
    </div>
  );
};

export const Contact: React.FC = () => {
  return (
    <div className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-[#0a0a2a]">
      <div className="absolute top-12 left-12 z-50">
        <button className="font-bebas text-white text-3xl flex items-center gap-2 hover:text-accent transition-colors">
          <span>&lt;</span> GO BACK
        </button>
      </div>
      {/* Space Whale Background Placeholder */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-48 bg-blue-500/20 rounded-full blur-[100px] rotate-12"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-96 bg-purple-500/20 rounded-full blur-[150px] -rotate-12"></div>
      </div>

      <div className="z-10 w-full max-w-3xl px-8">
        <div className="flex flex-col items-center mb-16">
          <div className="w-48 h-px bg-accent/50 mb-2"></div>
          <h2 className="font-bebas text-6xl md:text-8xl text-accent tracking-widest">CONTACT ME</h2>
          <div className="w-48 h-px bg-accent/50 mt-2"></div>
        </div>

        <form className="space-y-8 font-bebas text-2xl">
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            <label className="w-32 text-white">EMAIL :</label>
            <input 
              type="email" 
              placeholder="YOUR.EMAIL@GMAIL.COM"
              className="flex-1 bg-accent/10 border-b border-accent/30 p-4 text-accent placeholder:text-accent/30 focus:outline-none focus:border-accent transition-colors"
            />
          </div>
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            <label className="w-32 text-white">SUBJECT :</label>
            <input 
              type="text" 
              placeholder="SOMETHING SOMETHING"
              className="flex-1 bg-accent/10 border-b border-accent/30 p-4 text-accent placeholder:text-accent/30 focus:outline-none focus:border-accent transition-colors"
            />
          </div>
          <div className="flex flex-col md:flex-row gap-4">
            <label className="w-32 text-white pt-4">CONTENT :</label>
            <textarea 
              rows={4}
              placeholder="SOMETHING SOMETHING SOMETHING..."
              className="flex-1 bg-accent/10 border-b border-accent/30 p-4 text-accent placeholder:text-accent/30 focus:outline-none focus:border-accent transition-colors resize-none"
            />
          </div>
        </form>

        <div className="mt-16 flex justify-center gap-8">
          <a href="#" className="w-12 h-12 glass-card rounded-lg flex items-center justify-center text-white hover:bg-accent hover:text-black transition-all">
             <div className="font-bebas">GH</div>
          </a>
          <a href="#" className="w-12 h-12 glass-card rounded-lg flex items-center justify-center text-white hover:bg-accent hover:text-black transition-all">
             <div className="font-bebas">IN</div>
          </a>
          <a href="#" className="w-12 h-12 glass-card rounded-lg flex items-center justify-center text-white hover:bg-accent hover:text-black transition-all">
             <div className="font-bebas">IG</div>
          </a>
          <a href="#" className="w-12 h-12 glass-card rounded-lg flex items-center justify-center text-white hover:bg-accent hover:text-black transition-all">
             <div className="font-bebas">Bē</div>
          </a>
        </div>
      </div>
    </div>
  );
};
