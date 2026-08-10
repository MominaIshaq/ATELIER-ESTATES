import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function CanvasBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const frameCount = 293;
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const frameState = useRef({ frame: 1 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let loadedCount = 0;
    const images: HTMLImageElement[] = [];

    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      const numStr = i.toString().padStart(3, '0');
      img.src = `/frames/1/ezgif-frame-${numStr}.jpg`;
      
      img.onload = () => {
        loadedCount++;
        if (loadedCount === frameCount) {
          setImagesLoaded(true);
          imagesRef.current = images;
          drawFrame(1);
        }
      };
      images.push(img);
    }

    const drawFrame = (frameIndex: number) => {
      const img = imagesRef.current[frameIndex - 1];
      if (img && ctx) {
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
        
        // Deep Navy overlay: rgba(9, 26, 43, 0.4)
        ctx.fillStyle = "rgba(9, 26, 43, 0.4)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
    };

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      if (imagesRef.current.length === frameCount) {
        drawFrame(Math.round(frameState.current.frame));
      }
    };
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Bind scroll animation to the document body so it spans multiple sections
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1,
      }
    });

    tl.to(frameState.current, {
      frame: frameCount,
      snap: 'frame',
      ease: 'none',
      onUpdate: () => {
        drawFrame(Math.round(frameState.current.frame));
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 bg-dark pointer-events-none">
      <canvas 
        ref={canvasRef}
        className="w-full h-full transform-gpu"
      />
      {!imagesLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-dark">
          <div className="w-8 h-8 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
        </div>
      )}
    </div>
  );
}
