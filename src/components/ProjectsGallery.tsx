import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cn } from '../utils';

gsap.registerPlugin(ScrollTrigger);

const PROJECTS = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    title: 'Modern Villa',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    title: 'Minimalist Interior',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    title: 'Contemporary ADU',
  }
];

export function ProjectsGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  // Auto-slide logic
  useEffect(() => {
    if (selectedProject !== null) return; // Pause if modal is open

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PROJECTS.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [selectedProject]);

  // Modal animation
  useEffect(() => {
    if (selectedProject !== null && modalRef.current) {
      gsap.fromTo(modalRef.current,
        { opacity: 0, scale: 0.95 },
        { opacity: 1, scale: 1, duration: 0.5, ease: 'power3.out' }
      );
    }
  }, [selectedProject]);

  const handleCloseModal = () => {
    if (modalRef.current) {
      gsap.to(modalRef.current, {
        opacity: 0,
        scale: 0.95,
        duration: 0.4,
        ease: 'power3.in',
        onComplete: () => setSelectedProject(null)
      });
    } else {
      setSelectedProject(null);
    }
  };

  const getPositionClass = (index: number) => {
    if (index === activeIndex) return "translate-x-0 scale-100 z-20 opacity-100";
    
    // Previous item (left)
    if (index === (activeIndex - 1 + PROJECTS.length) % PROJECTS.length) {
      return "-translate-x-[60%] md:-translate-x-[75%] scale-75 z-10 opacity-40 hover:opacity-70 cursor-pointer";
    }
    
    // Next item (right)
    if (index === (activeIndex + 1) % PROJECTS.length) {
      return "translate-x-[60%] md:translate-x-[75%] scale-75 z-10 opacity-40 hover:opacity-70 cursor-pointer";
    }
    
    return "opacity-0 scale-50 z-0 pointer-events-none absolute";
  };

  return (
    <section ref={sectionRef} id="projects" className="w-full py-32 bg-dark text-background relative z-20 flex flex-col items-center overflow-hidden border-t border-white/5">
      
      {/* Heading */}
      <div className="text-center mb-16 md:mb-24 px-4 relative z-10">
        <h2 className="text-3xl md:text-5xl font-light font-sans tracking-tight text-white/90 leading-tight">
          Inspiring ADU Transformations:<br />
          Our Recent Projects
        </h2>
      </div>

      {/* Gallery Carousel */}
      <div className="relative w-full h-[40vh] md:h-[60vh] flex items-center justify-center">
        {PROJECTS.map((project, index) => {
          const isCenter = index === activeIndex;
          
          return (
            <div 
              key={project.id}
              onClick={() => isCenter ? setSelectedProject(project.id) : setActiveIndex(index)}
              className={cn(
                "absolute w-[60vw] md:w-[45vw] h-full transition-all duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)] origin-center shadow-2xl overflow-hidden group",
                getPositionClass(index),
                isCenter ? "cursor-pointer" : ""
              )}
            >
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-110"
              />
              
              {/* Overlay Indicators for Center Item */}
              {isCenter && (
                <>
                  <div className="absolute left-6 top-1/2 -translate-y-1/2 w-16 h-16 bg-white rounded-full flex items-center justify-center text-dark opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none shadow-lg">
                    <span className="text-[10px] font-bold tracking-widest uppercase">Drag</span>
                  </div>
                  <div className="absolute right-6 top-1/2 -translate-y-1/2 w-16 h-16 bg-white rounded-full flex items-center justify-center text-dark opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none shadow-lg">
                    <span className="text-[10px] font-bold tracking-widest uppercase">View</span>
                  </div>
                  <div className="absolute bottom-6 left-6 text-white font-sans text-xl drop-shadow-md">
                    {project.title}
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>

      {/* 3D View Modal */}
      {selectedProject !== null && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center">
          <div className="absolute inset-0 bg-dark/90 backdrop-blur-md" onClick={handleCloseModal} />
          
          <div ref={modalRef} className="relative w-[90vw] md:w-[80vw] h-[80vh] bg-dark rounded-2xl border border-white/10 overflow-hidden shadow-2xl flex flex-col">
            
            {/* Modal Header */}
            <div className="w-full h-16 border-b border-white/10 flex items-center justify-between px-6 bg-black/20 absolute top-0 z-10">
              <span className="text-xs font-semibold tracking-widest uppercase text-white/70">Interactive 3D View</span>
              <button 
                onClick={handleCloseModal}
                className="text-white hover:text-accent transition-colors p-2"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>

            {/* Video Player */}
            <div className="w-full h-full bg-black">
              <iframe 
                width="100%" 
                height="100%" 
                src="https://www.youtube.com/embed/2WLd1zCVX9g?autoplay=1&mute=0" 
                title="Property Video" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
