import Countdown from "react-countdown";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { COUPLE } from "../constants/data";

function Digit({ value, label }) {
  return (
    <div className="glass gradient-border flex w-20 flex-col items-center justify-center rounded-2xl py-4 sm:w-24 sm:py-6">
      <motion.span
        key={value}
        initial={{ y: -12, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="font-heading text-3xl font-bold text-maroon sm:text-4xl"
      >
        {String(value).padStart(2, "0")}
      </motion.span>
      <span className="mt-1 font-body text-[11px] uppercase tracking-widest text-dark/60">{label}</span>
    </div>
  );
}

function renderer({ days, hours, minutes, seconds, completed }) {
  if (completed) {
    return (
      <p className="font-decorative text-3xl text-maroon">The Celebration Has Begun! 🎉</p>
    );
  }
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5">
      <Digit value={days} label="Days" />
      <Digit value={hours} label="Hours" />
      <Digit value={minutes} label="Minutes" />
      <Digit value={seconds} label="Seconds" />
    </div>
  );
}

export default function CountdownSection() {
  return (
    <section
      id="countdown"
      className="relative flex min-h-[80vh] w-full flex-col items-center justify-center gap-8 bg-gradient-to-b from-pink/20 via-cream to-cream px-4 py-24 text-center"
    >
      <Reveal variant="up">
        <h2 className="font-heading text-3xl text-maroon sm:text-4xl">Counting Down To Forever</h2>
        <p className="mt-2 font-body text-dark/60">
          {COUPLE.date} &middot; {COUPLE.day}
        </p>
      </Reveal>

      <Reveal variant="scale" delay={0.2} className="glass gradient-border rounded-3xl px-6 py-8 sm:px-10">
        <Countdown date={new Date(COUPLE.eventISODate)} renderer={renderer} />
      </Reveal>
    </section>
  );
}
