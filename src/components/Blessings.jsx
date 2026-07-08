import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaHeart } from "react-icons/fa";
import Reveal from "./Reveal";

const STORAGE_KEY = "ring-ceremony-blessings";

export default function Blessings() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [wishes, setWishes] = useState([]);

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      setWishes(stored);
    } catch {
      setWishes([]);
    }
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    const newWish = { id: Date.now(), name: name.trim(), message: message.trim() };
    const updated = [newWish, ...wishes];
    setWishes(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    setName("");
    setMessage("");
  }

  return (
    <section className="relative w-full bg-gradient-to-b from-cream to-pink/10 px-4 py-24">
      <Reveal variant="up" className="mx-auto max-w-2xl text-center">
        <h2 className="font-heading text-3xl text-maroon sm:text-4xl">Send Your Blessings</h2>
        <p className="mt-2 font-body text-dark/60">Leave a heartfelt message for the soon-to-be-engaged couple.</p>
      </Reveal>

      <Reveal variant="scale" delay={0.15} className="mx-auto mt-10 max-w-lg">
        <form onSubmit={handleSubmit} className="glass gradient-border flex flex-col gap-4 rounded-2xl px-6 py-8 shadow-lg">
          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="rounded-xl border border-gold/40 bg-white/60 px-4 py-3 font-body text-sm text-dark outline-none focus:border-gold"
          />
          <textarea
            placeholder="Your Message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
            rows={3}
            className="resize-none rounded-xl border border-gold/40 bg-white/60 px-4 py-3 font-body text-sm text-dark outline-none focus:border-gold"
          />
          <motion.button
            type="submit"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="btn-ripple rounded-full bg-maroon px-6 py-3 font-heading text-sm uppercase tracking-widest text-cream shadow-md transition-colors hover:bg-gold hover:text-dark"
          >
            Send Blessings
          </motion.button>
        </form>
      </Reveal>

      <div className="mx-auto mt-10 flex max-w-2xl flex-col gap-4">
        <AnimatePresence>
          {wishes.map((w) => (
            <motion.div
              key={w.id}
              layout
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              className="glass flex items-start gap-3 rounded-xl px-5 py-4 shadow-sm"
            >
              <FaHeart className="mt-1 shrink-0 text-pink" />
              <div>
                <p className="font-heading text-sm text-maroon">{w.name}</p>
                <p className="font-body text-sm text-dark/70">{w.message}</p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {wishes.length === 0 && (
          <p className="text-center font-body text-sm text-dark/40">
            Be the first to send your blessings! 💌
          </p>
        )}
      </div>
    </section>
  );
}
