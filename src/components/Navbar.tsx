import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
  { to: "/gallery", label: "Gallery" },
  { to: "/locations", label: "Locations" },
  { to: "/contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "glass-dark py-3" : "py-6"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="relative w-9 h-9 rounded-full border border-[var(--gold)] flex items-center justify-center">
            <div className="absolute inset-1 rounded-full bg-[var(--gold)]/20" />
            <span className="relative text-gold font-display text-lg">S</span>
          </div>
          <div className="leading-none">
            <div className="font-display text-xl tracking-wide">Smile <span className="text-gold">Studios</span></div>
            <div className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">by Santu</div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="text-sm uppercase tracking-[0.2em] text-muted-foreground hover:text-gold transition-colors relative group"
              activeProps={{ className: "text-gold" }}
            >
              {n.label}
              <span className="absolute -bottom-2 left-0 w-0 h-px bg-[var(--gold)] group-hover:w-full transition-all duration-500" />
            </Link>
          ))}
        </nav>

        <Link
          to="/contact"
          className="hidden md:inline-flex px-5 py-2.5 text-xs uppercase tracking-[0.25em] border border-[var(--gold)]/40 text-gold hover:bg-[var(--gold)] hover:text-[var(--primary-foreground)] transition-all duration-500"
        >
          Book a Session
        </Link>

        <button className="md:hidden text-gold" onClick={() => setOpen(!open)} aria-label="menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="md:hidden glass-dark mt-3 mx-6 p-6 flex flex-col gap-4">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="text-sm uppercase tracking-[0.2em] text-muted-foreground hover:text-gold">
              {n.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}