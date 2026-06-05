import { Link } from "@tanstack/react-router";
import { Mail, Phone } from "lucide-react";

const Ig = (p:{size?:number;className?:string}) => (
  <svg width={p.size||16} height={p.size||16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={p.className}><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/></svg>
);
const Yt = (p:{size?:number;className?:string}) => (
  <svg width={p.size||16} height={p.size||16} viewBox="0 0 24 24" fill="currentColor" className={p.className}><path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8C22 15.2 22 12 22 12s0-3.2-.4-4.8zM10 15V9l5 3-5 3z"/></svg>
);

export function Footer() {
  return (
    <footer className="relative border-t border-[var(--gold)]/20 mt-32">
      <div className="mx-auto max-w-7xl px-6 py-16 grid md:grid-cols-4 gap-12">
        <div className="md:col-span-2">
          <div className="font-display text-3xl">Smile <span className="text-gradient-gold">Studios</span></div>
          <p className="mt-4 text-muted-foreground max-w-md">
            Cinematic luxury photography by Santu. Capturing moments, creating memories across PAN India for over a decade.
          </p>
          <div className="flex gap-4 mt-6">
            <a href="#" aria-label="Instagram" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:glow-gold transition-all"><Ig className="text-gold"/></a>
            <a href="#" aria-label="YouTube" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:glow-gold transition-all"><Yt className="text-gold"/></a>
            <a href="mailto:santu@smilestudios.in" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:glow-gold transition-all"><Mail size={16} className="text-gold"/></a>
            <a href="tel:+919666050637" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:glow-gold transition-all"><Phone size={16} className="text-gold"/></a>
          </div>
        </div>
        <div>
          <div className="text-xs uppercase tracking-[0.3em] text-gold mb-4">Explore</div>
          <ul className="space-y-2 text-muted-foreground">
            <li><Link to="/about" className="hover:text-gold">About</Link></li>
            <li><Link to="/projects" className="hover:text-gold">Projects</Link></li>
            <li><Link to="/gallery" className="hover:text-gold">Gallery</Link></li>
            <li><Link to="/locations" className="hover:text-gold">Locations</Link></li>
          </ul>
        </div>
        <div>
          <div className="text-xs uppercase tracking-[0.3em] text-gold mb-4">Studio</div>
          <p className="text-muted-foreground text-sm">Ramabhadradrapuram · Bobbili<br/>Visakhapatanam · Hyderabad</p>
          <p className="text-muted-foreground text-sm mt-3">santu@smilestudios.in<br/>+91 96660 50637</p>
        </div>
      </div>
      <div className="gold-divider" />
      <div className="mx-auto max-w-7xl px-6 py-6 flex flex-col md:flex-row justify-between text-xs text-muted-foreground uppercase tracking-[0.2em]">
        <span>© 2026 Smile Studios · Santu</span>
        <span>Crafted with & <a href="https://protfilo-manoj.vercel.app" target="_blank" rel="noopener noreferrer" className="hover:text-gold">ManojCoders</a></span>
      </div>
    </footer>
  );
}