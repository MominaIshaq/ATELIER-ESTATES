import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cn } from '../utils';

gsap.registerPlugin(ScrollTrigger);

interface RevealImageProps {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
}

export function RevealImage({ src, alt, className, imageClassName }: RevealImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const image = imageRef.current;
    
    if (!container || !image) return;

    gsap.set(container, { clipPath: 'inset(100% 0 0 0)' });
    gsap.set(image, { scale: 1.12 });

    ScrollTrigger.create({
      trigger: container,
      start: 'top 85%',
      onEnter: () => {
        gsap.to(container, {
          clipPath: 'inset(0% 0 0 0)',
          duration: 1.4,
          ease: 'power4.out',
        });
        
        gsap.to(image, {
          scale: 1,
          duration: 1.4,
          ease: 'power4.out',
        });
      },
      once: true,
    });
  }, []);

  return (
    <div ref={containerRef} className={cn("overflow-hidden", className)}>
      <img 
        ref={imageRef}
        src={src} 
        alt={alt} 
        className={cn("w-full h-full object-cover origin-center", imageClassName)} 
      />
    </div>
  );
}
