import { motion } from "framer-motion";
import { TESTIMONIALS } from "../data";
import { RevealText, Reveal, ParallaxWord } from "./anim";

export const Testimonials = () => {
  return (
    <section id="testimonials" className="relative overflow-hidden py-24 md:py-32 bg-forest text-sand">
      {/* <ParallaxWord text="PATIENT STORIES" className="text-sand/[0.05]" speed={120} /> */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        <div className="max-w-xl">
          <Reveal><span className="text-xs tracking-widest2 uppercase text-taupe font-semibold">Patient Stories</span></Reveal>
          <h2 className="mt-5 font-serif text-4xl md:text-5xl leading-tight tracking-tight text-sand font-medium">
            <RevealText text="In the words of the families we serve" />
          </h2>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-x-10 gap-y-12">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              data-testid={`testimonial-${t.name}`}
              className="flex flex-col"
            >
              <span className="font-serif text-6xl leading-none text-taupe/50">&ldquo;</span>
              <p className="mt-2 font-serif text-xl md:text-2xl leading-relaxed italic text-sand/90">
                {t.quote}
              </p>
              <div className="mt-8 flex items-center gap-4 pt-6 border-t border-sand/15">
                <img src={t.img} alt={t.name} className="w-12 h-12 object-cover grayscale" />
                <div>
                  <div className="font-serif text-lg text-sand">{t.name}</div>
                  <div className="text-[11px] uppercase tracking-widest2 text-taupe">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
