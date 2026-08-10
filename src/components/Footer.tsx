export function Footer() {
  return (
    <footer id="contact" className="relative bg-dark text-white py-20 px-8 md:px-12 overflow-hidden flex flex-col items-center justify-center min-h-[50vh]">
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none select-none overflow-hidden">
        <span className="font-serif text-[25vw] leading-none tracking-tighter whitespace-nowrap">ESTATES</span>
      </div>
      
      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-16 md:gap-0">
        <div className="flex flex-col gap-8">
          <div className="font-serif text-3xl tracking-widest leading-none flex flex-col">
            <span>ATELIER</span>
            <span>ESTATES</span>
          </div>
          
          <div className="flex gap-12 text-xs font-semibold tracking-widest uppercase text-textSecondary">
            <div className="flex flex-col gap-4">
              <a href="#vision" className="hover:text-white transition-colors">Vision</a>
              <a href="#architecture" className="hover:text-white transition-colors">Architecture</a>
            </div>
            <div className="flex flex-col gap-4">
              <a href="#investment" className="hover:text-white transition-colors">Investment</a>
              <a href="#projects" className="hover:text-white transition-colors">Projects</a>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start md:items-end gap-8 text-xs font-semibold tracking-widest uppercase text-textSecondary">
          <div className="flex flex-col items-start md:items-end gap-4">
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
            <a href="#viewings" className="hover:text-white transition-colors">Private Viewings</a>
          </div>
          <span className="text-white/30">© 2026 ATELIER ESTATES</span>
        </div>
      </div>
    </footer>
  );
}
