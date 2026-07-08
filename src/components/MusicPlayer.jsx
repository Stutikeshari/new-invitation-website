import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { FaMusic, FaPause } from "react-icons/fa";

/**
 * Floating background-music toggle button.
 * NOTE: Add your own royalty-free audio file at /public/audio/bg-music.mp3
 * Browsers block autoplay with sound, so playback starts only after user interaction.
 */
export default function MusicPlayer({ autoPlayTrigger }) {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (autoPlayTrigger && audioRef.current) {
      audioRef.current
        .play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false)); // Autoplay may be blocked — user can tap the button
    }
  }, [autoPlayTrigger]);

  function toggle() {
    if (!audioRef.current) return;
    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      audioRef.current.play().then(() => setPlaying(true));
    }
  }

  return (
    <>
      <audio ref={audioRef} loop src="/audio/bg-music.mp3" />
      <motion.button
        onClick={toggle}
        aria-label={playing ? "Pause background music" : "Play background music"}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full border border-gold bg-maroon text-gold shadow-[0_0_20px_rgba(212,175,55,0.4)]"
      >
        <motion.span
          animate={playing ? { scale: [1, 1.25, 1] } : { scale: 1 }}
          transition={{ duration: 1.2, repeat: playing ? Infinity : 0 }}
        >
          {playing ? <FaPause size={18} /> : <FaMusic size={18} />}
        </motion.span>
      </motion.button>
    </>
  );
}
