"use client";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Flower, Butterfly, Sparkle } from "./Ornaments";

const PETALS = ["#f4b6c2", "#f9d0d9", "#ffd9c4", "#fbe3e8"];
const rnd = (a, b) => a + Math.random() * (b - a);

export default function Floaters() {
  const reduce = useReducedMotion();
  const [items, setItems] = useState(null);

  useEffect(() => {
    const mobile = window.innerWidth < 640;
    setItems({
      petals: Array.from({ length: mobile ? 9 : 16 }, (_, i) => ({
        left: rnd(0, 100), size: rnd(14, 28), dur: rnd(13, 24), delay: -rnd(0, 24),
        drift: rnd(-120, 120), spin: rnd(180, 540), color: PETALS[i % PETALS.length],
      })),
      sparkles: Array.from({ length: mobile ? 8 : 14 }, () => ({
        left: rnd(2, 96), top: rnd(4, 95), size: rnd(8, 16), dur: rnd(2.5, 5), delay: -rnd(0, 5),
      })),
      butterflies: [
        { top: 18, color: "#ea94a6", dur: 26, size: 40 },
        { top: 52, color: "#f8c4a8", dur: 32, size: 34 },
        ...(mobile ? [] : [{ top: 76, color: "#d9a3a8", dur: 38, size: 30 }]),
      ],
    });
  }, []);

  if (!items || reduce) return null;
  return (
    <div className="pointer-events-none fixed inset-0 z-[5] overflow-hidden" aria-hidden="true">
      {items.petals.map((p, i) => (
        <span key={i} className="petal" style={{ left: `${p.left}%`, animationDuration: `${p.dur}s`, animationDelay: `${p.delay}s`, "--drift": `${p.drift}px`, "--spin": `${p.spin}deg` }}>
          <Flower size={p.size} petal={p.color} />
        </span>
      ))}
      {items.sparkles.map((s, i) => (
        <span key={i} className="twinkle" style={{ left: `${s.left}%`, top: `${s.top}%`, animationDuration: `${s.dur}s`, animationDelay: `${s.delay}s` }}>
          <Sparkle size={s.size} />
        </span>
      ))}
      {items.butterflies.map((b, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{ top: `${b.top}%`, left: "-60px" }}
          animate={{ x: ["0vw", "45vw", "80vw", "115vw"], y: [0, -50, 40, -20], rotate: [8, -6, 10, -4] }}
          transition={{ duration: b.dur, repeat: Infinity, ease: "easeInOut", delay: i * 6 }}
        >
          <Butterfly size={b.size} color={b.color} />
        </motion.div>
      ))}
    </div>
  );
}
