import { useEffect, useRef, useState } from "react";
import confetti from "canvas-confetti";
import Reveal from "./Reveal";
import { COUPLE } from "../constants/data";

const WIDTH = 340;
const HEIGHT = 220;

export default function ScratchCard() {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const [revealed, setRevealed] = useState(false);
  const isScratching = useRef(false);
  const confettiFired = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    // Golden glitter-style scratch layer
    const gradient = ctx.createLinearGradient(0, 0, WIDTH, HEIGHT);
    gradient.addColorStop(0, "#d4af37");
    gradient.addColorStop(0.5, "#f6e27a");
    gradient.addColorStop(1, "#b8860b");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    // Sparkle dots for glitter texture
    for (let i = 0; i < 250; i++) {
      ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.5})`;
      ctx.beginPath();
      ctx.arc(Math.random() * WIDTH, Math.random() * HEIGHT, Math.random() * 1.5, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.font = "bold 20px Poppins, sans-serif";
    ctx.fillStyle = "#6D213C";
    ctx.textAlign = "center";
    ctx.fillText("✨ Scratch To Reveal ✨", WIDTH / 2, HEIGHT / 2);

    ctx.globalCompositeOperation = "destination-out";
  }, []);

  function getPos(e) {
    const rect = canvasRef.current.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: ((clientX - rect.left) / rect.width) * WIDTH,
      y: ((clientY - rect.top) / rect.height) * HEIGHT,
    };
  }

  function scratchAt(x, y) {
    const ctx = canvasRef.current.getContext("2d");
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();
  }

  function checkProgress() {
    const ctx = canvasRef.current.getContext("2d");
    const { data } = ctx.getImageData(0, 0, WIDTH, HEIGHT);
    let cleared = 0;
    for (let i = 3; i < data.length; i += 4 * 12) {
      if (data[i] === 0) cleared++;
    }
    const total = data.length / (4 * 12);
    const pct = cleared / total;

    if (pct > 0.6 && !confettiFired.current) {
      confettiFired.current = true;
      setRevealed(true);
      confetti({
        particleCount: 120,
        spread: 90,
        origin: { y: 0.6 },
        colors: ["#D4AF37", "#6D213C", "#F8D7E1"],
      });
    }
  }

  function handleStart(e) {
    isScratching.current = true;
    const { x, y } = getPos(e);
    scratchAt(x, y);
  }
  function handleMove(e) {
    if (!isScratching.current) return;
    e.preventDefault();
    const { x, y } = getPos(e);
    scratchAt(x, y);
    checkProgress();
  }
  function handleEnd() {
    isScratching.current = false;
    checkProgress();
  }

  return (
    <section className="relative flex min-h-screen w-full flex-col items-center justify-center gap-8 bg-gradient-to-b from-cream to-pink/20 px-4 py-24 text-center">
      <Reveal variant="up">
        <h2 className="font-heading text-3xl text-maroon sm:text-4xl">A Little Surprise For You</h2>
        <p className="mt-2 font-body text-dark/60">Scratch the golden card below to reveal the date ✨</p>
      </Reveal>

      <Reveal variant="scale" delay={0.2}>
        <div
          ref={containerRef}
          className="relative overflow-hidden rounded-2xl border-2 border-gold shadow-[0_0_40px_rgba(212,175,55,0.3)]"
          style={{ width: WIDTH, height: HEIGHT }}
        >
          {/* Hidden content underneath */}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 bg-gradient-to-br from-maroon to-[#4a1729] text-cream">
            <p className="font-heading text-xl sm:text-2xl">{COUPLE.date}</p>
            <p className="font-body text-sm text-gold">{COUPLE.day} &middot; {COUPLE.time}</p>
            <p className="font-decorative mt-1 text-2xl text-pink">✨ Save The Date ✨</p>
          </div>

          <canvas
            ref={canvasRef}
            width={WIDTH}
            height={HEIGHT}
            className="absolute inset-0 h-full w-full cursor-pointer touch-none"
            onMouseDown={handleStart}
            onMouseMove={handleMove}
            onMouseUp={handleEnd}
            onMouseLeave={handleEnd}
            onTouchStart={handleStart}
            onTouchMove={handleMove}
            onTouchEnd={handleEnd}
          />
        </div>
      </Reveal>

      {revealed && (
        <Reveal variant="fade">
          <p className="font-heading text-sm uppercase tracking-widest text-maroon/70">
            Revealed! Keep scrolling for the countdown 👇
          </p>
        </Reveal>
      )}
    </section>
  );
}
