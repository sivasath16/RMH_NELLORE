import { motion } from "framer-motion";
import { CalendarCheck } from "lucide-react";
import { HOSPITAL } from "../data";

const TEAM_IMG = "/team.png";
const BUILDING_IMG = "/building.png";

export const Hero = ({ onBook }) => {
  return (
    <section id="home" className="px-4 md:px-8 pt-6">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative max-w-7xl mx-auto rounded-[2rem] overflow-hidden min-h-[60vh] md:min-h-[72vh]"
      >
        {/* building backdrop, fills the frame */}
        <img
          src={BUILDING_IMG}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover z-0"
        />

        {/* gradient overlay for legibility, bottom (light) to top (dark) */}
        <div className="absolute inset-0 z-0 bg-gradient-to-t from-[#82A587]/95 via-forest/85 to-forest-hover/90" />

        {/* soft clouds */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <div className="absolute top-8 right-16 w-72 h-40 bg-white/15 rounded-full blur-3xl" />
          <div className="absolute top-24 left-10 w-64 h-32 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-1/3 w-80 h-40 bg-white/10 rounded-full blur-3xl" />
        </div>

        {/* Giant word + team, centered together */}
        <p className="absolute top-6 md:top-9 inset-x-0 text-center text-[11px] md:text-xs tracking-widest2 uppercase text-sand/70 font-semibold z-10">
          {HOSPITAL.year} · {HOSPITAL.city}
        </p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.2 }}
          className="absolute top-[22%] md:top-[14%] inset-x-0 z-10 text-center font-serif font-semibold text-white leading-none tracking-tight text-[18vw] md:text-[20vw] whitespace-nowrap select-none"
        >
          RMH
        </motion.h1>

        <div className="absolute inset-x-0 bottom-0 flex justify-center z-20 pointer-events-none">
          <motion.img
            src={TEAM_IMG}
            alt="RMH Hospital medical team"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="h-[44vh] md:h-[60vh] w-auto object-contain drop-shadow-2xl"
          />
        </div>

        {/* Bottom content */}
        <div className="absolute bottom-0 inset-x-0 z-30 p-6 md:p-12 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.5 }}
            className="font-serif text-3xl md:text-5xl text-white font-medium leading-tight max-w-sm"
          >
            Trusted Medical<br />Experts Team
          </motion.h2>
          <motion.button
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.6 }}
            onClick={onBook}
            data-testid="hero-book-button"
            className="group self-start md:self-auto inline-flex items-center gap-2 bg-white text-forest px-8 py-4 rounded-full text-sm font-semibold tracking-wide transition-all hover:-translate-y-0.5 hover:shadow-xl"
          >
            <CalendarCheck size={18} /> Schedule Meeting
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
};
