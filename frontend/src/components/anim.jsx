import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];

// Fade + slide reveal when scrolled into view
export const Reveal = ({ children, delay = 0, y = 32, className = "", ...rest }) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.8, delay, ease: EASE }}
    className={className}
    {...rest}
  >
    {children}
  </motion.div>
);

// Word-by-word heading reveal
export const RevealText = ({ text, className = "", delay = 0 }) => {
  const words = text.split(" ");
  return (
    <span className={className} style={{ display: "inline" }}>
      {words.map((w, i) => (
        <motion.span
          key={i}
          style={{ display: "inline-block", willChange: "transform, opacity" }}
          initial={{ opacity: 0, y: "0.5em" }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, delay: delay + i * 0.05, ease: EASE }}
        >
          {w}&nbsp;
        </motion.span>
      ))}
    </span>
  );
};

// Parallax image — subtle vertical drift as it scrolls through viewport
export const ParallaxImage = ({ src, alt, className = "", amount = 12, imgClass = "" }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${amount}%`, `${amount}%`]);
  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        style={{ y, scale: 1.18 }}
        className={`w-full h-full object-cover ${imgClass}`}
      />
    </div>
  );
};

// Generic parallax layer — drifts vertically at a chosen speed as it scrolls through view
export const ParallaxLayer = ({ children, speed = 60, className = "", style = {} }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [speed, -speed]);
  return (
    <motion.div ref={ref} style={{ y, ...style }} className={className}>
      {children}
    </motion.div>
  );
};

// Huge faint watermark word that parallaxes behind a section
export const ParallaxWord = ({ text, speed = 90, className = "" }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], [-speed, speed]);
  return (
    <div ref={ref} className={`absolute inset-0 overflow-hidden pointer-events-none select-none ${className}`}>
      <motion.span
        style={{ x }}
        className="absolute top-1/2 -translate-y-1/2 whitespace-nowrap font-serif font-semibold leading-none tracking-tight text-[22vw] md:text-[16vw]"
      >
        {text}
      </motion.span>
    </div>
  );
};


// Top scroll progress bar
export const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[3px] bg-forest origin-left z-[60]"
      data-testid="scroll-progress"
    />
  );
};
