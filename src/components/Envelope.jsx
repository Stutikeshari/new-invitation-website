import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { COUPLE } from "../constants/data";

export default function Envelope({ onOpen }) {
  const [opened, setOpened] = useState(false);
  const [hidden, setHidden] = useState(false);
  const ref = useRef(null);

  // Mouse parallax / 3D tilt
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-50, 50], [10, -10]), { stiffness: 150, damping: 15 });
  const rotateY = useSpring(useTransform(mx, [-50, 50], [-10, 10]), { stiffness: 150, damping: 15 });

  function handleMouseMove(e) {
    const rect = ref.current.getBoundingClientRect();
    mx.set(((e.clientX - rect.left) / rect.width) * 100 - 50);
    my.set(((e.clientY - rect.top) / rect.height) * 100 - 50);
  }
  function handleMouseLeave() {
    mx.set(0);
    my.set(0);
  }

  function handleOpen() {
    if (opened) return;
    setOpened(true);
    onOpen?.();
    // After the opening animation plays, remove the envelope and scroll to hero
    setTimeout(() => {
      setHidden(true);
      const hero = document.getElementById("hero");
      if (window.__lenis && hero) {
        window.__lenis.scrollTo(hero, { duration: 1.4 });
      } else {
        hero?.scrollIntoView({ behavior: "smooth" });
      }
    }, 1600);
  }

  return (
    <AnimatePresence>
      {!hidden && (
        <motion.section
          className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-gradient-to-b from-dark via-maroon to-dark px-4"
          exit={{ opacity: 0, transition: { duration: 0.8 } }}
        >
          {/* Ambient glow */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(212,175,55,0.15),transparent_60%)]" />

          <div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ perspective: 1200 }}
            className="relative"
          >
            <motion.div
              style={{ rotateX: opened ? 0 : rotateX, rotateY: opened ? 0 : rotateY, transformStyle: "preserve-3d" }}
              animate={opened ? { scale: 1.05, y: -30 } : { scale: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-[300px] sm:w-[380px] md:w-[440px]"
            >
              {/* Envelope body */}
              <div className="relative rounded-lg border-2 border-gold bg-[#fdf6ec] shadow-[0_0_60px_rgba(212,175,55,0.35)]">
                {/* Back flap triangle (bottom) */}
                <div className="h-[220px] sm:h-[260px] md:h-[300px] w-full rounded-lg" />

                {/* Card content */}
                <div className="absolute inset-x-0 top-10 flex flex-col items-center gap-2 px-6 text-center">
                  <p className="font-decorative text-3xl text-maroon sm:text-4xl">
                    {COUPLE.groom} <span className="text-gold">❤</span> {COUPLE.bride}
                  </p>
                  <p className="font-heading text-xs uppercase tracking-[0.25em] text-dark/60 sm:text-sm">
                    Ring Ceremony Invitation
                  </p>
                </div>

                {/* Top flap */}
                <motion.div
                  className="absolute inset-x-0 top-0 origin-top"
                  style={{ transformStyle: "preserve-3d" }}
                  animate={opened ? { rotateX: 180 } : { rotateX: 0 }}
                  transition={{ duration: 1, ease: [0.65, 0, 0.35, 1] }}
                >
                  <svg viewBox="0 0 440 220" className="w-full drop-shadow-lg" preserveAspectRatio="none">
                    <polygon points="0,0 440,0 220,180" fill="#f3e3c8" stroke="#D4AF37" strokeWidth="2" />
                  </svg>

                  {/* Wax seal */}
                  <motion.div
                    className="absolute left-1/2 top-[38%] flex h-14 w-14 -translate-x-1/2 items-center justify-center rounded-full bg-maroon shadow-lg ring-2 ring-gold"
                    animate={
                      opened
                        ? { scale: [1, 1.3, 0], rotate: [0, 15, 45], opacity: [1, 1, 0] }
                        : { scale: 1, rotate: 0, opacity: 1 }
                    }
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                  >
                    <span className="font-decorative text-xl text-gold">SR</span>
                  </motion.div>
                </motion.div>
              </div>

              {/* Golden glow ring on hover */}
              <motion.div
                className="pointer-events-none absolute -inset-3 rounded-xl"
                style={{ boxShadow: "0 0 40px 10px rgba(212,175,55,0.25)" }}
                animate={{ opacity: [0.4, 0.8, 0.4] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
            </motion.div>

            {/* Invitation sliding upward after open */}
            <AnimatePresence>
              {opened && (
                <motion.div
                  className="absolute inset-x-0 top-0 flex flex-col items-center gap-1 text-center"
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: -140, opacity: 1 }}
                  transition={{ delay: 0.5, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="font-decorative text-3xl text-gold sm:text-4xl">
                    {COUPLE.groom} <span className="text-pink">❤</span> {COUPLE.bride}
                  </p>
                  <p className="font-heading text-xs uppercase tracking-[0.3em] text-cream/80">
                    You're Invited
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Tap to open button */}
          <AnimatePresence>
            {!opened && (
              <motion.button
                onClick={handleOpen}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-ripple absolute bottom-16 rounded-full border border-gold bg-gold/10 px-8 py-3 font-heading text-sm uppercase tracking-[0.2em] text-gold shadow-[0_0_25px_rgba(212,175,55,0.3)] backdrop-blur-sm transition-colors hover:bg-gold hover:text-dark sm:bottom-20"
              >
                Tap To Open
              </motion.button>
            )}
          </AnimatePresence>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
