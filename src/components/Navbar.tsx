import { useEffect, useState } from 'react';
import { cn } from '../utils';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out flex items-center justify-between px-8 md:px-12",
        scrolled ? "h-20 bg-background/95 backdrop-blur-sm text-textPrimary shadow-sm" : "h-28 bg-transparent text-white mix-blend-difference"
      )}
    >
      <div className="font-serif text-xl tracking-widest leading-none flex flex-col">
        <span>ATELIER</span>
        <span>ESTATES</span>
      </div>

      <div className="hidden md:flex items-center gap-10 text-xs font-semibold tracking-widest uppercase">
        <a href="#vision" className="hover:text-accent transition-colors">Vision</a>
        <a href="#architecture" className="hover:text-accent transition-colors">Architecture</a>
        <a href="#investment" className="hover:text-accent transition-colors">Investment</a>
        <a href="#projects" className="hover:text-accent transition-colors">Projects</a>
      </div>

      <div>
        <a 
          href="#contact" 
          className="text-xs font-semibold tracking-widest uppercase border-b border-current pb-1 hover:text-accent hover:border-accent transition-colors"
          data-cursor="link"
        >
          Enquire
        </a>
      </div>
    </nav>
  );
}
