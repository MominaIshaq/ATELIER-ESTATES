import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitReveal } from './SplitReveal';

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const content = contentRef.current;
    
    if (!container || !content) return;

    // Scroll animation
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: 'top top',
        end: 'bottom top',
        scrub: 1,
        pin: true,
      }
    });

    tl.to(content, {
      y: '-20%',
      opacity: 0,
      ease: 'none'
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <section ref={containerRef} className="relative w-full h-screen text-white pointer-events-none">
      <div ref={contentRef} className="relative z-10 w-full h-full flex flex-col items-center justify-center pt-20 px-4">
        <div className="text-center flex flex-col items-center gap-6">
          <p className="text-[10px] font-sans font-semibold tracking-[0.3em] uppercase text-white/70">
            The Art<br/>Of Living
          </p>
          
          <SplitReveal 
            as="h1" 
            text="A private residence shaped by light, space and silence."
            className="font-serif text-5xl md:text-7xl lg:text-8xl max-w-5xl leading-[1.1] tracking-tight"
            delay={0.4}
          />
        </div>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 pointer-events-auto">
          <a href="#intro" className="text-[10px] font-sans font-semibold tracking-[0.2em] uppercase hover:text-accent transition-colors" data-cursor="link">
            Explore Residence ↓
          </a>
        </div>
      </div>
    </section>
  );
}
