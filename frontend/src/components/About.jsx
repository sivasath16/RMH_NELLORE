import { Reveal, RevealText, ParallaxImage, ParallaxWord } from "./anim";

const POINTS = [
  { k: "01", t: "Multi-speciality", d: "Every discipline under one refined roof." },
  { k: "02", t: "Critical Care", d: "24/7 emergency & intensive care units." },
  { k: "03", t: "Advanced Imaging", d: "Precision diagnostics with modern technology." },
  { k: "04", t: "Human First", d: "A patient-centred, considered approach." },
];

export const About = () => {
  return (
    <section id="about" className="relative py-24 md:py-32 overflow-hidden">
      {/* <ParallaxWord text="RMH" className="text-forest/[0.04]" speed={90} /> */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-16 md:gap-24 items-center">
        <Reveal className="relative" y={40}>
          <ParallaxImage
            src="https://images.unsplash.com/photo-1771270731007-5998fa136d12?crop=entropy&cs=srgb&fm=jpg&q=85&w=800"
            alt="Hospital interior"
            className="w-full h-[460px]"
            amount={14}
          />
          <div className="hidden sm:block absolute -bottom-10 -right-8 w-56 h-64 border-8 border-sand">
            <ParallaxImage
              src="https://images.unsplash.com/photo-1782397132123-0166b524d6bc?crop=entropy&cs=srgb&fm=jpg&q=85&w=500"
              alt="Care detail"
              className="w-full h-full"
              amount={20}
            />
          </div>
        </Reveal>

        <div>
          <Reveal>
            <span className="text-xs tracking-widest2 uppercase text-forest font-semibold">Our Philosophy</span>
          </Reveal>
          <h2 className="mt-5 font-serif text-4xl md:text-5xl leading-tight tracking-tight text-ink font-medium">
            <RevealText text="Trusted, thoughtful medicine for Nellore." />
          </h2>
          <Reveal delay={0.15}>
            <p className="mt-6 text-lg leading-relaxed text-slate">
              RMH Hospital cares for the families of Nellore with a 4.7-star patient rating. We believe exceptional healthcare is measured not only in outcomes, but in the calm, dignity and warmth with which it is delivered.
            </p>
          </Reveal>

          <div className="mt-10 grid sm:grid-cols-2 gap-x-10 gap-y-8">
            {POINTS.map((p, i) => (
              <Reveal key={p.k} delay={0.1 + i * 0.1} className="border-t border-border pt-4" data-testid={`about-point-${p.k}`}>
                <div className="font-serif text-xl text-taupe">{p.k}</div>
                <h4 className="mt-2 font-serif text-xl text-ink font-medium">{p.t}</h4>
                <p className="mt-1 text-sm text-slate leading-relaxed">{p.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
