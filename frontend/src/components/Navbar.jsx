import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import { HOSPITAL } from "../data";

const LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Departments", href: "#departments" },
  { label: "Doctors", href: "#doctors" },
  { label: "Stories", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export const Navbar = ({ onBook }) => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const marquee = `24/7 Emergency & Trauma Care  ·  Call ${HOSPITAL.emergency}  ·  Ambulance On Call  ·  NABH Accredited  ·  `;

  return (
    <>
      <div data-testid="emergency-banner" className="bg-crimson text-sand/95 py-2 overflow-hidden whitespace-nowrap">
        <div className="inline-flex animate-marquee">
          <span className="text-[11px] tracking-widest2 uppercase font-medium">{marquee.repeat(4)}</span>
          <span className="text-[11px] tracking-widest2 uppercase font-medium">{marquee.repeat(4)}</span>
        </div>
      </div>

      <header
        data-testid="main-navbar"
        className="sticky top-3 z-50 px-4 md:px-8 mt-3"
      >
        <nav className={`max-w-6xl mx-auto flex items-center justify-between h-16 px-5 md:px-6 rounded-full border transition-all duration-300 ${
          scrolled ? "bg-white/70 backdrop-blur-xl border-white/70 shadow-[0_8px_30px_rgba(44,76,59,0.10)]" : "bg-white/40 backdrop-blur-md border-white/50"
        }`}>
          <a href="#home" data-testid="logo-link" className="flex flex-col leading-none">
            <span className="font-serif font-semibold text-2xl text-ink tracking-tight">RMH Hospital</span>
            <span className="text-[10px] font-sans tracking-widest2 uppercase text-forest mt-0.5">Nellore, Andhra Pradesh</span>
          </a>

          <div className="hidden lg:flex items-center gap-9">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                data-testid={`nav-${l.label.toLowerCase()}`}
                className="text-[13px] font-medium tracking-wide text-slate hover:text-forest transition-colors relative group"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-forest transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onBook}
              data-testid="navbar-book-button"
              className="hidden sm:inline-flex bg-forest text-sand px-6 py-3 text-[13px] font-semibold tracking-wide transition-all hover:bg-forest-hover"
            >
              Book Consultation
            </button>
            <button className="lg:hidden text-ink" onClick={() => setOpen((v) => !v)} data-testid="mobile-menu-toggle">
              {open ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </nav>

        {open && (
          <div className="lg:hidden max-w-6xl mx-auto mt-2 bg-white/80 backdrop-blur-xl border border-white/70 rounded-2xl px-6 py-5 flex flex-col gap-4 shadow-lg" data-testid="mobile-menu">
            {LINKS.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-1 text-slate font-medium tracking-wide" data-testid={`mobile-nav-${l.label.toLowerCase()}`}>
                {l.label}
              </a>
            ))}
            <a href={`tel:${HOSPITAL.emergency}`} className="flex items-center gap-2 text-crimson font-semibold">
              <Phone size={16} /> Emergency: {HOSPITAL.emergency}
            </a>
            <button onClick={() => { setOpen(false); onBook(); }} className="bg-forest text-sand px-6 py-3 font-semibold tracking-wide mt-1" data-testid="mobile-book-button">
              Book Consultation
            </button>
          </div>
        )}
      </header>
    </>
  );
};
