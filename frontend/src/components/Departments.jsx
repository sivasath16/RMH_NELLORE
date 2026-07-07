import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { DEPARTMENTS } from "../data";
import { RevealText, Reveal, ParallaxWord } from "./anim";

export const Departments = ({ onBook }) => {
  return (
    <section id="departments" className="relative overflow-hidden py-24 md:py-32 bg-stone/40 border-y border-border">
      {/* <ParallaxWord text="SPECIALITIES" className="text-forest/[0.04]" speed={120} /> */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-xl">
            <Reveal><span className="text-xs tracking-widest2 uppercase text-forest font-semibold">Centres of Excellence</span></Reveal>
            <h2 className="mt-5 font-serif text-4xl md:text-5xl leading-tight tracking-tight text-ink font-medium">
              <RevealText text="Departments & Specialities" />
            </h2>
          </div>
          <p className="text-slate max-w-sm">
            Comprehensive, specialist-led care across every stage and season of life.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-border">
          {DEPARTMENTS.map((d, i) => {
            const Icon = d.icon;
            return (
              <motion.button
                key={d.name}
                onClick={onBook}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: (i % 3) * 0.06 }}
                data-testid={`department-book-${d.name}`}
                className="group text-left bg-sand/60 hover:bg-white p-8 md:p-10 border-b border-r border-border transition-colors"
              >
                <div className="flex items-start justify-between">
                  <Icon size={26} strokeWidth={1.25} className="text-forest" />
                  <ArrowUpRight size={18} className="text-taupe opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </div>
                <h3 className="mt-6 font-serif text-2xl text-ink font-medium">{d.name}</h3>
                <p className="mt-2 text-sm text-slate leading-relaxed">{d.desc}</p>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
