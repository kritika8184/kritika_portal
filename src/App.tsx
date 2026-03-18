import React, { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar, BottomControls } from './components/Navigation';
import { Hero, WorkExperience, Projects, Contact } from './components/Sections';
import { Earth } from './components/Earth';
import { ChevronLeft, ChevronRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const earthRef = useRef<HTMLDivElement>(null);
  const astronautRef = useRef<HTMLDivElement>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Hero Title Animation
      const title = document.querySelector('.hero-title');
      if (title) {
        gsap.fromTo(title, 
          { opacity: 0, scale: 0.8 },
          { opacity: 1, scale: 1, duration: 1.5, ease: 'power4.out', delay: 0.5 }
        );
      }

      // Earth Rotation and Scaling on Scroll
      const sections = gsap.utils.toArray('.section');
      
      gsap.to(earthRef.current, {
        rotate: 360,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
        }
      });

      // Section Transitions
      sections.forEach((section: any, i: number) => {
        ScrollTrigger.create({
          trigger: section,
          start: 'top center',
          onEnter: () => setCurrentSlide(i),
          onEnterBack: () => setCurrentSlide(i),
        });
      });

      // Astronaut Animation
      gsap.to(astronautRef.current, {
        y: -20,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  const descriptions = [
    "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled",
    "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled",
    "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled",
    ""
  ];

  const astronautImages = [
    "https://cdn-icons-png.flaticon.com/512/2026/2026462.png", // Laptop
    "https://cdn-icons-png.flaticon.com/512/2026/2026450.png", // Dabbing (approx)
    "https://cdn-icons-png.flaticon.com/512/2026/2026458.png", // Coin (approx)
    ""
  ];

  const sectionBackgrounds = [
    "https://images.unsplash.com/photo-1464802686167-b939a6910659?auto=format&fit=crop&q=80&w=1920",
    "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&q=80&w=1920",
    "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&q=80&w=1920",
    "https://images.unsplash.com/photo-1518133910546-b6c2fb7d79e3?auto=format&fit=crop&q=80&w=1920" // Whale-like or deep sea
  ];

  return (
    <div ref={containerRef} className="relative bg-[#050505] min-h-screen">
      {/* Global Background */}
      <div className="fixed inset-0 z-0 pointer-events-none transition-opacity duration-1000">
        <img 
          src={sectionBackgrounds[currentSlide]} 
          alt="Space Background" 
          className="w-full h-full object-cover opacity-40 transition-all duration-1000"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/60"></div>
      </div>

      <Navbar />
      
      {/* Shared Earth Component */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 z-20 pointer-events-none">
        <Earth ref={earthRef} />
        
        {/* Astronaut Wrapper */}
        <div 
          ref={astronautRef}
          className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-[120%] z-30 flex flex-col items-center pointer-events-auto cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
        >
          {/* Astronaut Illustration Placeholder */}
          <div className="w-24 h-32 relative">
             <div className="absolute inset-0 bg-white rounded-full opacity-10 blur-xl"></div>
             {astronautImages[currentSlide] && (
               <img 
                  src={astronautImages[currentSlide]} 
                  alt="Astronaut" 
                  className="w-full h-full object-contain filter drop-shadow-[0_0_10px_rgba(255,255,255,0.5)] transition-all duration-500"
                  referrerPolicy="no-referrer"
               />
             )}
          </div>
          
          {/* Click to Open Label */}
          {currentSlide < 3 && !isOpen && (
            <div className="mt-4 flex flex-col items-center animate-bounce">
              <div className="w-12 h-12 border-2 border-white/20 rounded-lg flex items-center justify-center relative">
                <div className="absolute -top-1 -left-1 w-3 h-3 border-t-2 border-l-2 border-white"></div>
                <div className="absolute -bottom-1 -right-1 w-3 h-3 border-b-2 border-r-2 border-white"></div>
                <span className="font-bebas text-white text-[10px] text-center leading-tight">CLICK<br/>TO OPEN</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Description Box */}
      {currentSlide < 3 && isOpen && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-40 w-full max-w-2xl px-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="glass-card p-8 rounded-sm relative">
            <div className="absolute -top-2 -left-2 w-6 h-6 border-t-2 border-l-2 border-accent"></div>
            <div className="absolute -bottom-2 -right-2 w-6 h-6 border-b-2 border-r-2 border-accent"></div>
            
            <p className="text-white text-center text-lg md:text-xl leading-relaxed font-roboto font-light">
              {descriptions[currentSlide]}
            </p>
          </div>
        </div>
      )}

      {/* Navigation Chevrons */}
      <div className="fixed top-1/2 left-4 -translate-y-1/2 z-50">
        <button className="w-12 h-24 border-2 border-accent/30 rounded-full flex items-center justify-center text-accent hover:bg-accent/10 transition-colors">
          <ChevronLeft size={32} />
        </button>
      </div>
      <div className="fixed top-1/2 right-4 -translate-y-1/2 z-50">
        <button className="w-12 h-24 border-2 border-accent/30 rounded-full flex items-center justify-center text-accent hover:bg-accent/10 transition-colors">
          <ChevronRight size={32} />
        </button>
      </div>

      <main className="relative z-10">
        <section className="section h-screen">
          <Hero />
        </section>
        <section className="section h-screen">
          <WorkExperience />
        </section>
        <section className="section h-screen">
          <Projects />
        </section>
        <section className="section h-screen">
          <Contact />
        </section>
      </main>

      <BottomControls />
    </div>
  );
}
