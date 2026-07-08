import { motion } from "framer-motion";
import { COUPLE } from "../constants/data";
import Reveal from "./Reveal";
import { GoldenParticles, Sparkles } from "./Particles";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-cream via-pink/30 to-cream px-4 py-24 text-center"
    >
      <GoldenParticles count={18} />
      <Sparkles count={10} />

      {/* Decorative floral blobs */}
      <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-pink/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-gold/20 blur-3xl" />

      <Reveal variant="blur" className="glass gradient-border relative z-10 max-w-2xl rounded-3xl px-6 py-10 sm:px-12 sm:py-14">
        <Reveal variant="fade" delay={0.1}>
          <p className="font-heading text-sm uppercase tracking-[0.3em] text-maroon/80">
            Together With Our Families
          </p>
        </Reveal>

        <Reveal variant="up" delay={0.25}>
          <p className="mt-2 font-heading italic text-dark/70">
            Request The Pleasure Of Your Presence
          </p>
        </Reveal>

        <Reveal variant="scale" delay={0.4}>
          <div className="mt-8 flex flex-col items-center justify-center gap-2 sm:flex-row sm:gap-4">
            <span className="font-decorative text-5xl text-maroon sm:text-6xl">{COUPLE.groom}</span>
            <motion.span
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 1.4, repeat: Infinity }}
              className="text-3xl text-gold sm:text-4xl"
            >
              ❤
            </motion.span>
            <span className="font-decorative text-5xl text-maroon sm:text-6xl">{COUPLE.bride}</span>
          </div>
        </Reveal>

        <Reveal variant="up" delay={0.55}>
          <h2 className="mt-6 font-heading text-2xl font-semibold tracking-wide text-dark sm:text-3xl">
            Ring Ceremony
          </h2>
        </Reveal>

        <Reveal variant="up" delay={0.7}>
          <p className="mt-3 font-body text-lg text-maroon sm:text-xl">
            {COUPLE.date} &middot; {COUPLE.day}
          </p>
        </Reveal>

        <Reveal variant="up" delay={0.9}>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              const el = document.getElementById("countdown");
              window.__lenis ? window.__lenis.scrollTo(el) : el?.scrollIntoView({ behavior: "smooth" });
            }}
            className="btn-ripple mt-10 rounded-full bg-maroon px-8 py-3 font-heading text-sm uppercase tracking-[0.2em] text-cream shadow-lg transition-colors hover:bg-gold hover:text-dark"
          >
            Save The Date
          </motion.button>
        </Reveal>
      </Reveal>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 flex flex-col items-center gap-2 text-maroon/70"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
      >
        <span className="font-heading text-[11px] uppercase tracking-[0.2em]">Scroll</span>
        <svg width="18" height="26" viewBox="0 0 18 26" fill="none">
          <rect x="1" y="1" width="16" height="24" rx="8" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="9" cy="8" r="2" fill="currentColor" />
        </svg>
      </motion.div>
    </section>
  );
}
