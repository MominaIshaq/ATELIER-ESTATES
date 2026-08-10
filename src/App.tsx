import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
import { CustomCursor } from './components/CustomCursor';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ScrollSequence } from './components/ScrollSequence';
import { FloorplanView } from './components/FloorplanView';
import { ROISection } from './components/ROISection';
import { ProjectsGallery } from './components/ProjectsGallery';

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      // We will handle RAF manually with GSAP ticker
    });
    
    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove((time) => {
        lenis.raf(time * 1000);
      });
    };
  }, []);

  return (
    <>
      <Preloader />
      <CustomCursor />
      <Navbar />
      <main className="relative z-10 w-full min-h-screen bg-transparent text-textPrimary cursor-none">
        <ScrollSequence />
        {/* We add an explicit bg-dark wrapper here to transition into the dark theme components */}
        <div className="bg-dark">
          <FloorplanView />
          <ROISection />
          <ProjectsGallery />
        </div>
      </main>
      <Footer />
    </>
  );
}

export default App;
