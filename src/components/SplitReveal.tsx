import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cn } from '../utils';

gsap.registerPlugin(ScrollTrigger);

interface SplitRevealProps {
  text: string;
  className?: string;
  as?: React.ElementType;
  delay?: number;
}

export function SplitReveal({ text, className, as: Component = 'div', delay = 0 }: SplitRevealProps) {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Simple word splitting since GSAP SplitText is a premium plugin
    const words = container.querySelectorAll('.word-wrapper');
    const texts = container.querySelectorAll('.word-text');

    gsap.set(texts, { y: '100%', opacity: 0 });

    ScrollTrigger.create({
      trigger: container,
      start: 'top 90%',
      onEnter: () => {
        gsap.to(texts, {
          y: '0%',
          opacity: 1,
          duration: 1.2,
          ease: 'power4.out',
          stagger: 0.05,
          delay: delay,
        });
      },
      once: true,
    });
  }, [delay]);

  // Pre-split the text into words wrapped in overflow-hidden spans
  const words = text.split(' ').map((word, i) => (
    <span key={i} className="inline-block overflow-hidden word-wrapper mr-[0.25em]">
      <span className="inline-block word-text">{word}</span>
    </span>
  ));

  return (
    <Component ref={containerRef} className={cn(className)}>
      {words}
    </Component>
  );
}
