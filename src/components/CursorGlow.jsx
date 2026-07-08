import { useEffect, useRef } from "react";

/** Subtle glow that follows the cursor — desktop only (hidden on touch devices via CSS). */
export default function CursorGlow() {
  const ref = useRef(null);

  useEffect(() => {
    function handleMove(e) {
      if (ref.current) {
        ref.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
      }
    }
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return <div ref={ref} className="cursor-glow hidden sm:block" />;
}
