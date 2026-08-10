import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { RequestTourModal } from './RequestTourModal';
import { ContactModal } from './ContactModal';

gsap.registerPlugin(ScrollTrigger);

// Custom element type for model-viewer
declare global {
  namespace JSX {
    interface IntrinsicElements {
      'model-viewer': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        src: string;
        alt?: string;
        'camera-controls'?: boolean;
        'auto-rotate'?: boolean;
        'rotation-per-second'?: string;
        'shadow-intensity'?: string;
        'environment-image'?: string;
        exposure?: string;
        'disable-zoom'?: boolean;
      };
    }
  }
}

export function FloorplanView() {
  const containerRef = useRef<HTMLElement>(null);
  const [isTourModalOpen, setIsTourModalOpen] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  return (
    <section ref={containerRef} className="relative w-full min-h-screen text-background flex items-center justify-center py-24 px-8 md:px-12 z-10" id="architecture">
      {/* Background dark overlay to ensure readability */}
      <div className="absolute inset-0 bg-dark pointer-events-none" />

      <div className="relative z-10 w-full max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 h-full min-h-[80vh]">
        
        {/* Left Side: 3D Model */}
        <div className="lg:col-span-8 flex items-center justify-center h-[50vh] lg:h-full bg-background/5 rounded-2xl border border-background/10 shadow-2xl relative overflow-hidden group backdrop-blur-sm">
          <div className="absolute top-6 left-6 flex items-center gap-2 text-xs font-semibold tracking-widest text-background/50 z-10">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            INTERACTIVE 3D MODEL
          </div>
          
          <model-viewer
            src="/house.glb"
            alt="Modern 3-Story House"
            camera-controls
            auto-rotate
            rotation-per-second="10deg"
            shadow-intensity="1.5"
            exposure="1.2"
            disable-zoom
            style={{ width: '100%', height: '100%' }}
          />
        </div>

        {/* Right Side: Dashboard Details */}
        <div className="lg:col-span-4 flex flex-col gap-6 h-full justify-center">
          
          <div className="bg-background/5 backdrop-blur-md rounded-2xl border border-background/10 p-8 flex flex-col gap-8 shadow-2xl">
            {/* Header */}
            <div>
              <h2 className="text-4xl font-serif mb-2">$2,850,000</h2>
              <p className="text-sm text-background/60 font-medium">Minimalist Staggered-Volume Residence</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 border-y border-background/10 py-6">
              <div className="flex flex-col gap-1">
                <span className="text-2xl font-serif">3</span>
                <span className="text-[10px] uppercase tracking-widest text-background/50">Floors</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-2xl font-serif">4</span>
                <span className="text-[10px] uppercase tracking-widest text-background/50">Beds</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-2xl font-serif">4.5</span>
                <span className="text-[10px] uppercase tracking-widest text-background/50">Baths</span>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 text-[10px] uppercase tracking-widest font-semibold">
              <span className="bg-background/5 border border-background/10 px-3 py-1.5 rounded-full text-accent">Staggered Volumes</span>
              <span className="bg-background/5 border border-background/10 px-3 py-1.5 rounded-full text-background/70">Minimalist Boxy</span>
            </div>

            {/* Calculator */}
            <div className="flex flex-col gap-6 pt-4">
              <h3 className="text-[10px] uppercase tracking-widest text-background/50 flex items-center gap-2">
                <span className="w-4 border-t border-background/20" />
                Valuation Calculator
              </h3>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <span className="text-xs text-background/50">Term</span>
                  <span className="text-sm">30 Years</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-xs text-background/50">Interest Rate</span>
                  <span className="text-sm">4.5%</span>
                </div>
                <div className="flex flex-col gap-1 pt-4">
                  <span className="text-xs text-background/50">Down Payment</span>
                  <span className="text-lg font-serif">$570,000</span>
                </div>
                <div className="flex flex-col gap-1 pt-4">
                  <span className="text-xs text-background/50">Est. per month</span>
                  <span className="text-lg font-serif text-accent">$11,552</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="grid grid-cols-2 gap-4 pt-4 mt-auto">
              <button 
                onClick={() => setIsTourModalOpen(true)}
                className="bg-background text-dark py-3 px-4 text-xs font-semibold tracking-widest uppercase transition-all duration-300 hover:bg-accent hover:text-background hover:-translate-y-1 cursor-pointer shadow-lg hover:shadow-accent/20 ease-out"
                aria-haspopup="dialog"
              >
                Request Tour
              </button>
              <button 
                onClick={() => setIsContactModalOpen(true)}
                className="bg-transparent border border-background/20 text-background py-3 px-4 text-xs font-semibold tracking-widest uppercase transition-all duration-300 hover:bg-background/10 hover:border-background/40 hover:-translate-y-1 cursor-pointer ease-out"
                aria-haspopup="dialog"
              >
                Contact
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Modals */}
      <RequestTourModal 
        isOpen={isTourModalOpen} 
        onClose={() => setIsTourModalOpen(false)} 
      />
      <ContactModal 
        isOpen={isContactModalOpen} 
        onClose={() => setIsContactModalOpen(false)} 
      />
    </section>
  );
}
