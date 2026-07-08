import { useMemo } from "react";
import { motion } from "framer-motion";

/** Floating golden particles — used on the loading screen & hero. */
export function GoldenParticles({ count = 30 }) {
  const particles = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: Math.random() * 4 + 2,
        delay: Math.random() * 5,
        duration: Math.random() * 6 + 5,
      })),
    [count]
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full bg-gold/80 shadow-[0_0_8px_2px_rgba(212,175,55,0.6)]"
          style={{ left: `${p.left}%`, width: p.size, height: p.size }}
          initial={{ y: "100vh", opacity: 0 }}
          animate={{ y: "-10vh", opacity: [0, 1, 1, 0] }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}

/** Falling rose petals — triggered after the envelope opens. */
export function RosePetals({ count = 22, active = true }) {
  const petals = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: Math.random() * 14 + 10,
        delay: Math.random() * 4,
        duration: Math.random() * 4 + 6,
        rotate: Math.random() * 360,
      })),
    [count]
  );

  if (!active) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
      {petals.map((p) => (
        <motion.div
          key={p.id}
          className="absolute"
          style={{ left: `${p.left}%`, top: "-5%" }}
          initial={{ y: "-10vh", opacity: 0, rotate: 0 }}
          animate={{ y: "110vh", opacity: [0, 1, 1, 0.7], rotate: p.rotate }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <svg width={p.size} height={p.size} viewBox="0 0 24 24" fill="none">
            <path
              d="M12 2C7 2 3 6 3 12c0 6 4.5 9 9 10 4.5-1 9-4 9-10 0-6-4-10-9-10z"
              fill="#F8D7E1"
              opacity="0.85"
            />
            <path d="M12 2c-2 3-2 7 0 20" stroke="#6D213C" strokeWidth="0.5" opacity="0.3" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}

/** Twinkling sparkles used behind the scratch card & hero text. */
export function Sparkles({ count = 14, className = "" }) {
  const sparks = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        top: Math.random() * 100,
        left: Math.random() * 100,
        delay: Math.random() * 2,
      })),
    [count]
  );
  return (
    <div className={`pointer-events-none absolute inset-0 ${className}`}>
      {sparks.map((s) => (
        <span
          key={s.id}
          className="absolute animate-sparkle text-gold"
          style={{ top: `${s.top}%`, left: `${s.left}%`, animationDelay: `${s.delay}s` }}
        >
          ✦
        </span>
      ))}
    </div>
  );
}
