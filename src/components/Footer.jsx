import { useEffect, useRef } from "react";
import confetti from "canvas-confetti";
import { motion } from "framer-motion";
import { COUPLE } from "../constants/data";
import Reveal from "./Reveal";

export default function Footer() {
  const sectionRef = useRef(null);
  const fired = useRef(false);

  useEffect(() => {
    const el = sectionRef.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !fired.current) {
          fired.current = true;
          const colors = ["#D4AF37", "#6D213C", "#F8D7E1", "#FFFFFF"];
          const duration = 2500;
          const end = Date.now() + duration;

          (function frame() {
            confetti({ particleCount: 3, angle: 60, spread: 55, origin: { x: 0 }, colors });
            confetti({ particleCount: 3, angle: 120, spread: 55, origin: { x: 1 }, colors });
            if (Date.now() < end) requestAnimationFrame(frame);
          })();

          setTimeout(() => {
            confetti({ particleCount: 150, spread: 100, origin: { y: 0.5 }, colors, startVelocity: 45 });
          }, 300);
        }
      },
      { threshold: 0.4 }
    );
    if (el) observer.observe(el);
    return () => el && observer.unobserve(el);
  }, []);

  return (
    <footer
      ref={sectionRef}
      className="relative flex min-h-[70vh] w-full flex-col items-center justify-center gap-4 overflow-hidden bg-gradient-to-b from-maroon to-dark px-4 py-24 text-center text-cream"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(212,175,55,0.15),transparent_60%)]" />

      <Reveal variant="up">
        <h2 className="font-heading text-3xl sm:text-4xl">Thank You</h2>
      </Reveal>
      <Reveal variant="up" delay={0.15}>
        <p className="max-w-md font-body text-cream/80">We can't wait to celebrate with you</p>
      </Reveal>

      <Reveal variant="scale" delay={0.3}>
        <p className="font-decorative mt-4 text-4xl text-gold sm:text-5xl">
          {COUPLE.groom} <span className="text-pink">❤</span> {COUPLE.bride}
        </p>
      </Reveal>

      <motion.div
        className="mt-10 text-xs uppercase tracking-[0.3em] text-cream/50"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        viewport={{ once: true }}
      >
        Made with love &middot; {new Date().getFullYear()}
      </motion.div>
    </footer>
  );
}
