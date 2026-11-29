"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, Music, VolumeX } from "lucide-react";

export function MusicToggle({ on, toggle }) {
  return (
    <button onClick={toggle} aria-pressed={on} aria-label={on ? "Pause music" : "Play music"}
      className="btn-ghost fixed right-4 top-4 z-40 grid h-12 w-12 place-items-center rounded-full shadow-lg backdrop-blur">
      {on ? <Music size={20} /> : <VolumeX size={20} />}
      {on && <span className="absolute inset-0 animate-ping rounded-full border border-champagne-400/60 [animation-duration:2.4s]" aria-hidden="true" />}
    </button>
  );
}

export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const f = () => setShow(window.scrollY > 700);
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.button initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 16 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top"
          className="btn-gold !fixed bottom-5 right-4 z-40 grid h-12 w-12 place-items-center rounded-full">
          <ArrowUp size={20} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
