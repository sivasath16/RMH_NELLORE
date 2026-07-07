import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Star, Search } from "lucide-react";
import { DOCTORS } from "../data";
import { RevealText, Reveal, ParallaxWord } from "./anim";
import { DoctorDialog } from "./DoctorDialog";

export const Doctors = ({ onBook }) => {
  const [cat, setCat] = useState("All Doctors");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);
  const [open, setOpen] = useState(false);

  const categories = useMemo(
    () => ["All Doctors", ...Array.from(new Set(DOCTORS.map((d) => d.category)))],
    []
  );

  const filtered = DOCTORS.filter((d) => {
    const inCat = cat === "All Doctors" || d.category === cat;
    const q = query.trim().toLowerCase();
    const inQuery = !q || d.name.toLowerCase().includes(q) || d.specialty.toLowerCase().includes(q);
    return inCat && inQuery;
  });

  const viewDetails = (d) => { setSelected(d); setOpen(true); };

  return (
    <section id="doctors" className="relative overflow-hidden py-24 md:py-32">
      {/* <ParallaxWord text="OUR TEAM" className="text-ink/[0.035]" speed={110} /> */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-serif text-4xl md:text-5xl leading-tight tracking-tight text-ink font-medium">
            <RevealText text="Your Trusted Medical Team" />
          </h2>
          <Reveal delay={0.15}>
            <p className="mt-4 text-slate">
              Dedicated specialists delivering personalised, advanced healthcare for every patient.
            </p>
          </Reveal>
        </div>

        {/* Filters */}
        <div className="mt-12 flex flex-col lg:flex-row lg:items-center gap-4">
          <span className="text-sm font-semibold text-ink shrink-0">Doctors Category:</span>
          <div className="flex flex-wrap gap-2 flex-1">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                data-testid={`doctor-filter-${c}`}
                className={`px-5 py-2 rounded-full text-sm font-medium border transition-all ${
                  cat === c
                    ? "bg-forest text-sand border-forest"
                    : "bg-white text-slate border-border hover:border-forest hover:text-forest"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="relative lg:w-72 shrink-0">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-taupe" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              data-testid="doctor-search"
              placeholder="Search doctors…"
              className="w-full bg-white border border-border rounded-full pl-11 pr-4 py-3 text-sm text-ink placeholder:text-slate/60 focus:outline-none focus:border-forest transition-colors"
            />
          </div>
        </div>

        {/* Cards */}
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((doc, i) => (
            <motion.div
              key={doc.name}
              layout
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
              data-testid={`doctor-card-${doc.name}`}
              className="bg-white rounded-3xl border border-border shadow-[0_8px_30px_rgba(44,76,59,0.06)] p-4 flex flex-col"
            >
              <div className="flex items-start justify-between px-2 pt-1">
                <div>
                  <h3 className="font-serif text-xl text-ink font-medium">{doc.name}</h3>
                  <p className="text-[11px] uppercase tracking-widest2 text-forest font-semibold mt-0.5">{doc.specialty}</p>
                </div>
                <span className="flex items-center gap-1 bg-sand border border-border rounded-full px-2.5 py-1 text-xs font-semibold text-ink">
                  <Star size={12} className="fill-taupe text-taupe" /> {doc.rating}
                </span>
              </div>

              <div className="mt-4 h-52 rounded-2xl overflow-hidden bg-sand">
                <img src={doc.img} alt={doc.name} className="w-full h-full object-cover object-top" />
              </div>

              <div className="px-2 mt-4 flex-1">
                <div className="text-[11px] uppercase tracking-widest2 text-taupe">Bio</div>
                <p className="mt-1 text-sm text-slate leading-relaxed line-clamp-3">{doc.bio}</p>
              </div>

              <div className="mt-5 flex gap-3">
                <button
                  onClick={() => viewDetails(doc)}
                  data-testid={`doctor-details-${doc.name}`}
                  className="flex-1 border border-forest text-forest rounded-full py-2.5 text-sm font-semibold hover:bg-forest hover:text-sand transition-all"
                >
                  View Details
                </button>
                <button
                  onClick={onBook}
                  data-testid={`doctor-book-${doc.name}`}
                  className="flex-1 bg-forest text-sand rounded-full py-2.5 text-sm font-semibold hover:bg-forest-hover transition-all"
                >
                  Book Appointment
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-slate mt-12" data-testid="doctors-empty">No doctors match your search.</p>
        )}
      </div>

      <DoctorDialog doctor={selected} open={open} onOpenChange={setOpen} onBook={onBook} />
    </section>
  );
};
