import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaTimes } from "react-icons/fa";
import { GALLERY_IMAGES } from "../constants/data";
import Reveal, { StaggerGroup, StaggerItem } from "./Reveal";

export default function Gallery() {
  const [active, setActive] = useState(null);

  return (
    <section className="relative w-full bg-gradient-to-b from-cream to-pink/10 px-4 py-24">
      <Reveal variant="up" className="mx-auto max-w-2xl text-center">
        <h2 className="font-heading text-3xl text-maroon sm:text-4xl">Our Moments</h2>
        <p className="mt-2 font-body text-dark/60">A glimpse into our journey together.</p>
      </Reveal>

      <StaggerGroup className="mx-auto mt-16 columns-2 gap-4 sm:columns-3 [column-fill:_balance]" stagger={0.1}>
        {GALLERY_IMAGES.map((src, i) => (
          <StaggerItem key={src} variant="scale" className="mb-4 break-inside-avoid">
            <button
              onClick={() => setActive(src)}
              className="group relative block w-full overflow-hidden rounded-xl border-2 border-transparent shadow-md transition-all duration-300 hover:-translate-y-1 hover:rotate-1 hover:border-gold hover:shadow-[0_0_25px_rgba(212,175,55,0.4)]"
            >
              <img
                src={src}
                alt={`Wedding memory ${i + 1}`}
                loading="lazy"
                className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-maroon/0 transition-colors duration-300 group-hover:bg-maroon/10" />
            </button>
          </StaggerItem>
        ))}
      </StaggerGroup>

      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <motion.img
              src={active}
              alt="Enlarged wedding memory"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="max-h-[85vh] max-w-full rounded-xl border-2 border-gold shadow-2xl"
            />
            <button
              onClick={() => setActive(null)}
              aria-label="Close image"
              className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center rounded-full bg-gold text-dark"
            >
              <FaTimes />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
