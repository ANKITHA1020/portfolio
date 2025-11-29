export default function Footer() {
  return (
    <footer className="bg-dark-bg py-12 border-t border-neon-teal/10">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-text-muted text-sm font-mono flex items-center gap-2">
          <span className="text-neon-teal">©</span> {new Date().getFullYear()} Ankitha K N
        </div>

        <div className="flex gap-8">
          <a href="https://github.com/ANKITHA1020/" target="_blank" rel="noreferrer" className="text-text-muted hover:text-neon-teal transition-colors text-sm font-mono uppercase tracking-wider hover:shadow-[0_0_10px_rgba(0,242,234,0.4)]">Github</a>
          <a href="http://www.linkedin.com/in/ankitha-k-n-32297b277" target="_blank" rel="noreferrer" className="text-text-muted hover:text-neon-teal transition-colors text-sm font-mono uppercase tracking-wider hover:shadow-[0_0_10px_rgba(0,242,234,0.4)]">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}
