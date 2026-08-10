import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function ScrollSequence() {
  const containerRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const frameState = useRef({ frame: 0 });

  const textOverlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    const textOverlay = textOverlayRef.current;
    if (!container || !canvas || !textOverlay) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const folders = [
      { name: 'test1', count: 150 },
      { name: 'test2', count: 135 },
      { name: 'test3', count: 135 },
      { name: 'test4', count: 135 },
      { name: 'test5', count: 135 },
      { name: 'test6', count: 135 },
    ];

    const totalFrames = folders.reduce((acc, folder) => acc + folder.count, 0);
    const images: HTMLImageElement[] = [];
    let loadedCount = 0;

    // Load all images sequentially
    folders.forEach(folder => {
      for (let i = 1; i <= folder.count; i++) {
        const img = new Image();
        const numStr = i.toString().padStart(3, '0');
        img.src = `/${folder.name}/ezgif-frame-${numStr}.jpg`;
        
        const handleLoad = () => {
          loadedCount++;
          if (loadedCount === totalFrames) {
            setImagesLoaded(true);
            imagesRef.current = images;
            drawFrame(Math.round(frameState.current.frame));
          }
        };

        img.onload = handleLoad;
        img.onerror = () => {
          console.warn(`Failed to load frame ${numStr} in ${folder.name}`);
          handleLoad();
        };
        images.push(img);
      }
    });

    const drawFrame = (frameIndex: number) => {
      const img = imagesRef.current[frameIndex];
      if (img && ctx && img.complete && img.naturalWidth > 0) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        const canvasRatio = canvas.width / canvas.height;
        const imgRatio = img.width / img.height;
        
        let drawWidth = canvas.width;
        let drawHeight = canvas.height;
        let drawX = 0;
        let drawY = 0;

        if (canvasRatio > imgRatio) {
          drawHeight = canvas.width / imgRatio;
          drawY = (canvas.height - drawHeight) / 2;
        } else {
          drawWidth = canvas.height * imgRatio;
          drawX = (canvas.width - drawWidth) / 2;
        }
        
        ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);
      }
    };

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      if (imagesRef.current.length === totalFrames) {
        drawFrame(Math.round(frameState.current.frame));
      }
    };
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const gsapCtx = gsap.context(() => {
      // Scroll animation
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: 'top top',
          end: '+=600%', // Long scroll distance for 825 frames
          scrub: 1,
          pin: true,
        }
      });

      tl.to(frameState.current, {
        frame: totalFrames - 1,
        snap: 'frame',
        ease: 'none',
        onUpdate: () => {
          drawFrame(Math.round(frameState.current.frame));
        }
      }, 0);

      // Fade out text overlay during the first 10% of the scroll
      tl.to(textOverlay, {
        opacity: 0,
        y: -30,
        duration: 0.1,
        ease: 'power1.inOut'
      }, 0);
    });

    return () => {
      gsapCtx.revert();
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <section ref={containerRef} id="vision" className="relative w-full h-screen bg-background text-dark overflow-hidden">
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
        <canvas 
          ref={canvasRef}
          className="w-full h-full transform-gpu"
        />
        {!imagesLoaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-background">
            <div className="w-8 h-8 border-2 border-dark/20 border-t-dark rounded-full animate-spin"></div>
          </div>
        )}
      </div>

      {/* Aesthetic Text & CTA Overlay */}
      <div 
        ref={textOverlayRef}
        className="absolute inset-0 z-10 flex flex-col items-center justify-center px-8 md:px-16 pt-40 md:pt-48 pointer-events-none"
      >
        <div className="max-w-4xl flex flex-col items-center text-center">
          <span className="block text-[10px] md:text-xs font-sans font-semibold tracking-[0.3em] uppercase text-accent mb-6">
            01 / The Vision
          </span>
          <h1 className="text-5xl md:text-[6.5rem] font-serif text-dark mb-8 leading-[1.05] tracking-tight">
            Architecture<br/>in motion.
          </h1>
          <p className="text-base md:text-xl font-sans text-dark/70 mb-12 max-w-lg">
            A contemporary residence shaped by light, proportion, and precise geometric harmony.
          </p>
          


        </div>
      </div>
    </section>
  );
}
