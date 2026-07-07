import { Phone, Mail, MapPin, ArrowUpRight } from "lucide-react";
import { HOSPITAL } from "../data";

const LINKS = [
  { label: "About", href: "#about" },
  { label: "Departments", href: "#departments" },
  { label: "Doctors", href: "#doctors" },
  { label: "Stories", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export const Footer = ({ onBook }) => {
  return (
    <footer className="bg-ink text-sand/70">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-24">
        <div className="grid md:grid-cols-12 gap-12">
          <div className="md:col-span-5">
            <div className="font-serif text-4xl text-sand font-medium">RMH Hospital</div>
            <div className="text-[11px] uppercase tracking-widest2 text-taupe mt-1">Nellore, Andhra Pradesh</div>
            <p className="mt-6 text-sm leading-relaxed text-sand/60 max-w-sm">
              {HOSPITAL.tagline} A trusted multi-speciality hospital caring for Nellore's families, rated 4.7★ by patients.
            </p>
            <button onClick={onBook} data-testid="footer-book-button" className="mt-8 inline-flex items-center gap-2 border border-sand/30 text-sand px-6 py-3 text-sm font-semibold tracking-wide hover:bg-sand hover:text-ink transition-all">
              Book Consultation <ArrowUpRight size={16} />
            </button>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <div className="text-[11px] uppercase tracking-widest2 text-taupe mb-5">Explore</div>
            <ul className="space-y-3 text-sm">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="hover:text-sand transition-colors" data-testid={`footer-${l.label.toLowerCase()}`}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <div className="text-[11px] uppercase tracking-widest2 text-taupe mb-5">Reach Us</div>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3"><MapPin size={16} className="mt-0.5 shrink-0 text-taupe" /> {HOSPITAL.address}</li>
              <li className="flex items-center gap-3"><Phone size={16} className="text-taupe" /> {HOSPITAL.phone}</li>
              <li className="flex items-center gap-3"><Mail size={16} className="text-taupe" /> {HOSPITAL.email}</li>
              <li>
                <a href={`tel:${HOSPITAL.emergency}`} data-testid="footer-emergency" className="text-crimson font-semibold hover:underline">
                  Emergency · {HOSPITAL.emergency}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-sand/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-6 text-xs text-sand/40 flex flex-col sm:flex-row justify-between gap-2">
          <span>© {new Date().getFullYear()} RMH Hospital, Nellore. All rights reserved.</span>
          <span className="uppercase tracking-widest2">NABH Accredited · Multi-Speciality</span>
        </div>
      </div>
    </footer>
  );
};
