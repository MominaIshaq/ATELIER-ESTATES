import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export function Preloader() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const numberRef = useRef<HTMLSpanElement>(null);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const text = textRef.current;
    const number = numberRef.current;

    if (!container || !text || !number) return;

    // Simulate loading progress
    const loadingState = { progress: 0 };
    
    const tl = gsap.timeline({
      onComplete: () => {
        setIsComplete(true);
      }
    });

    // Animate the counter
    tl.to(loadingState, {
      progress: 100,
      duration: 2.5,
      ease: "power2.inOut",
      onUpdate: () => {
        if (number) {
          number.innerText = Math.round(loadingState.progress).toString().padStart(3, '0') + '%';
        }
      }
    }, 0);

    // Subtle scale for the main text
    tl.fromTo(text, 
      { scale: 0.95, opacity: 0, y: 20 },
      { scale: 1, opacity: 1, y: 0, duration: 1.5, ease: "power3.out" }, 
    0);

    // The reveal: Screen splits or slides up
    tl.to(text, {
      opacity: 0,
      y: -30,
      duration: 0.8,
      ease: "power3.in"
    }, 2.5);

    tl.to(number, {
      opacity: 0,
      y: -20,
      duration: 0.5,
      ease: "power3.in"
    }, 2.6);

    tl.to(container, {
      yPercent: -100,
      duration: 1.2,
      ease: "expo.inOut"
    }, 3.0);

  }, []);

  if (isComplete) return null;

  return (
    <div 
      ref={containerRef} 
      className="fixed inset-0 z-[999] bg-dark flex flex-col items-center justify-center text-background will-change-transform"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center text-center">
        <h1 ref={textRef} className="font-serif text-5xl md:text-7xl tracking-widest text-background mb-8 font-light uppercase opacity-0">
          Atelier Estates
        </h1>
        <div className="w-[1px] h-12 bg-accent/50 mb-8" />
        <span ref={numberRef} className="font-sans text-sm md:text-base tracking-[0.3em] text-accent">
          000%
        </span>
      </div>
    </div>
  );
}
