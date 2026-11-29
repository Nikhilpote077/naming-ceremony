"use client";
import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const COLORS = ["#e9cf92", "#c99a4b", "#f4b6c2", "#ffd9c4", "#d9a3a8", "#fff6dc"];

export default function Confetti({ burst }) {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(false);
  const pieces = useMemo(
    () => Array.from({ length: 46 }, (_, i) => ({
      x: (Math.random() - 0.5) * 140, // vw spread
      fall: 60 + Math.random() * 40,
      rot: Math.random() * 720 - 360,
      size: 6 + Math.random() * 8,
      dur: 2.4 + Math.random() * 1.6,
      color: COLORS[i % COLORS.length],
      round: i % 3 === 0,
    })),
    [burst]
  );
  useEffect(() => {
    if (!burst || reduce) return;
    setShow(true);
    const t = setTimeout(() => setShow(false), 4400);
    return () => clearTimeout(t);
  }, [burst, reduce]);
  if (!show) return null;
  return (
    <div className="pointer-events-none fixed inset-0 z-[70] overflow-hidden" aria-hidden="true">
      {pieces.map((p, i) => (
        <motion.span
          key={i}
          className="absolute left-1/2 top-[45%]"
          style={{ width: p.size, height: p.round ? p.size : p.size * 0.5, background: p.color, borderRadius: p.round ? "50%" : 2 }}
          initial={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
          animate={{ x: `${p.x}vw`, y: [`-20vh`, `${p.fall}vh`], opacity: [1, 1, 0], rotate: p.rot }}
          transition={{ duration: p.dur, ease: "easeOut" }}
        />
      ))}
    </div>
  );
}
