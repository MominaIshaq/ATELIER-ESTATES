import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { cn } from '../utils';

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [hoverState, setHoverState] = useState<'normal' | 'view' | 'link'>('normal');

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) {
      setIsTouchDevice(true);
      return;
    }

    const cursor = cursorRef.current;
    if (!cursor) return;

    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    window.addEventListener('mousemove', onMouseMove);

    const render = () => {
      // Smooth interpolation
      cursorX += (mouseX - cursorX) * 0.2;
      cursorY += (mouseY - cursorY) * 0.2;
      
      gsap.set(cursor, {
        x: cursorX,
        y: cursorY,
      });

      requestAnimationFrame(render);
    };
    
    const rafId = requestAnimationFrame(render);

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      const link = target.closest('a, button');
      const viewable = target.closest('[data-cursor="view"]');

      if (viewable) {
        setHoverState('view');
      } else if (link) {
        setHoverState('link');
      } else {
        setHoverState('normal');
      }
    };

    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (isTouchDevice) return null;

  return (
    <div 
      ref={cursorRef}
      className={cn(
        "fixed top-0 left-0 w-3 h-3 -ml-1.5 -mt-1.5 rounded-full bg-accent pointer-events-none z-[9999] flex items-center justify-center transition-all duration-300 ease-out",
        hoverState === 'view' && "w-20 h-20 -ml-10 -mt-10 bg-dark/90 backdrop-blur-sm border border-white/10 text-background",
        hoverState === 'link' && "w-10 h-10 -ml-5 -mt-5 bg-transparent border-2 border-accent"
      )}
    >
      {hoverState === 'view' && (
        <span className="text-[10px] font-sans font-semibold tracking-widest uppercase text-accent">
          View
        </span>
      )}
    </div>
  );
}
