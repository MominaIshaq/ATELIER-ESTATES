import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cn } from '../utils';

gsap.registerPlugin(ScrollTrigger);

export function ROISection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageContainerRef = useRef<HTMLDivElement>(null);
  const textNumberRef = useRef<HTMLDivElement>(null);
  const overlayTextRef = useRef<HTMLDivElement>(null);
  const topTextRef = useRef<HTMLDivElement>(null);
  const numberTextRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const imageContainer = imageContainerRef.current;
    const textNumber = textNumberRef.current;
    const overlayText = overlayTextRef.current;
    const topText = topTextRef.current;
    const numberText = numberTextRef.current;

    if (!section || !imageContainer || !textNumber || !overlayText || !topText || !numberText) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: '+=300%',
        scrub: 1,
        pin: true,
      }
    });

    // Initial state
    gsap.set(overlayText, { opacity: 0, y: 50 });
    gsap.set(numberText, { innerText: 193 });

    // Phase 1: Number counting up and moving slightly, image scaling up
    tl.to(numberText, {
      innerText: 2800,
      snap: 'innerText',
      duration: 1,
      ease: 'none',
      onUpdate: function() {
        if (numberText) {
          // Format with commas if needed, though simple string is fine
          numberText.innerHTML = `$${Math.round(Number(numberText.innerText)).toLocaleString()}`;
        }
      }
    }, 0)
    .to(textNumber, {
      x: '-20%',
      opacity: 0,
      duration: 1,
      ease: 'power2.inOut'
    }, 0.5)
    .to(topText, {
      opacity: 0,
      y: -50,
      duration: 1,
      ease: 'power2.inOut'
    }, 0.5)
    .to(imageContainer, {
      width: '100%',
      height: '100vh',
      y: 0,
      borderRadius: 0,
      duration: 1.5,
      ease: 'power3.inOut'
    }, 0)
    // Phase 2: Fade in the overlay text inside the expanded image
    .to(overlayText, {
      opacity: 1,
      y: 0,
      duration: 0.5,
      ease: 'power2.out'
    }, 1.2);

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <section ref={sectionRef} id="investment" className="relative w-full h-screen bg-dark text-background overflow-hidden flex items-center justify-center z-20">
      
      {/* Top Left Text */}
      <div ref={topTextRef} className="absolute top-24 left-12 md:left-24 z-10 font-sans">
        <h2 className="text-3xl md:text-5xl font-light leading-tight tracking-tight text-white/80">
          Maximize<br />
          Profits<br />
          Minimize<br />
          Stress
        </h2>
      </div>

      {/* Giant Number Text */}
      <div ref={textNumberRef} className="absolute bottom-12 right-[-10%] md:right-12 z-20 pointer-events-none">
        <h3 ref={numberTextRef} className="text-[150px] md:text-[250px] font-sans font-light tracking-tighter leading-none text-accent">
          $193
        </h3>
      </div>

      {/* Central Image Container that scales up */}
      <div 
        ref={imageContainerRef} 
        className="relative z-10 w-[60vw] md:w-[45vw] h-[50vh] md:h-[60vh] overflow-hidden rounded-md shadow-2xl origin-center will-change-transform"
      >
        <img 
          src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
          alt="Modern Architecture" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30" />
        
        {/* Overlay Text that appears when image is full screen */}
        <div ref={overlayTextRef} className="absolute inset-0 flex items-center justify-center p-8 text-center z-20">
          <h2 className="text-3xl md:text-6xl font-light font-sans tracking-tight text-white max-w-4xl leading-[1.2]">
            Accelerate Your ROI with Quick Deployment
          </h2>
        </div>
      </div>

    </section>
  );
}
