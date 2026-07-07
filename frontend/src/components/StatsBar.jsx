import { motion } from "framer-motion";
import { STATS } from "../data";

export const StatsBar = () => (
  <section className="bg-sand border-b border-border">
    <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-2 md:grid-cols-4 divide-x divide-border">
      {STATS.map((s, i) => (
        <motion.div
          key={s.label}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="py-8 md:py-10 px-6 first:pl-0"
          data-testid={`stat-${s.label}`}
        >
          <div className="font-serif text-4xl md:text-5xl text-forest font-medium">{s.value}</div>
          <div className="text-xs uppercase tracking-widest2 text-slate mt-2">{s.label}</div>
        </motion.div>
      ))}
    </div>
  </section>
);
