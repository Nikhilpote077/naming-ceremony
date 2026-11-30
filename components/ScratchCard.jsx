"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { RotateCcw, CalendarHeart, Clock3 } from "lucide-react";
import { invitation, formatDate } from "@/lib/invitation";
import { Sparkle } from "./Ornaments";
import Confetti from "./Confetti";

const BRUSH = 56;
const THRESHOLD = 0.4; // fraction scratched before auto-reveal

export default function ScratchCard() {
  const reduce = useReducedMotion();
  const wrap = useRef(null);
  const canvas = useRef(null);
  const last = useRef(null);
  const moves = useRef(0);
  const touched = useRef(false);
  const [revealed, setRevealed] = useState(false);
  const [burst, setBurst] = useState(0);
  const date = formatDate();

  const paint = useCallback(() => {
    const c = canvas.current,
      w = wrap.current;
    if (!c || !w) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = w.clientWidth,
      H = w.clientHeight;
    c.width = W * dpr;
    c.height = H * dpr;
    const ctx = c.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = "source-over";
    const g = ctx.createLinearGradient(0, 0, W, H);
    ["#d9b46a", "#f3e2b3", "#c99a4b", "#ecd599", "#b8893a"].forEach(
      (col, i, a) => g.addColorStop(i / (a.length - 1), col),
    );
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    // fine glitter
    for (let i = 0; i < 260; i++) {
      ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.55})`;
      const s = Math.random() * 2.2 + 0.4;
      ctx.fillRect(Math.random() * W, Math.random() * H, s, s);
    }
    // diagonal sheen
    const sheen = ctx.createLinearGradient(0, 0, W, 0);
    sheen.addColorStop(0, "rgba(255,255,255,0)");
    sheen.addColorStop(0.5, "rgba(255,255,255,.28)");
    sheen.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, W, H);
    // border + label
    ctx.strokeStyle = "rgba(120,80,30,.45)";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(10, 10, W - 20, H - 20);
    ctx.fillStyle = "rgba(90,58,32,.78)";
    ctx.textAlign = "center";
    ctx.font = `italic 600 ${Math.round(W / 11)}px "Cormorant Garamond", Georgia, serif`;
    ctx.fillText("Scratch here", W / 2, H / 2 - 2);
    ctx.font = `${Math.round(W / 22)}px "Jost", sans-serif`;
    ctx.fillText("✦  ✦  ✦", W / 2, H / 2 + W / 12);
    touched.current = false;
  }, []);

  useEffect(() => {
    paint();
    const w = wrap.current;
    let lastW = w.clientWidth;
    const ro = new ResizeObserver(() => {
      if (w.clientWidth !== lastW && !touched.current) {
        lastW = w.clientWidth;
        paint();
      }
    });
    ro.observe(w);
    document.fonts?.ready.then(() => !touched.current && paint());
    return () => ro.disconnect();
  }, [paint]);

  const pos = (e) => {
    const r = canvas.current.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  const progress = () => {
    const c = canvas.current;
    const { width, height } = c;
    const data = c.getContext("2d").getImageData(0, 0, width, height).data;
    let clear = 0,
      total = 0;
    for (let i = 3; i < data.length; i += 4 * 24) {
      total++;
      if (data[i] < 40) clear++;
    }
    return clear / total;
  };

  const finish = () => {
    if (revealed) return;
    setRevealed(true);
    setBurst((b) => b + 1);
  };

  const scratch = (e) => {
    if (!last.current || revealed) return;
    const ctx = canvas.current.getContext("2d");
    const p = pos(e);
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = BRUSH;
    ctx.beginPath();
    ctx.moveTo(last.current.x, last.current.y);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    last.current = p;
    if (++moves.current % 6 === 0 && progress() > THRESHOLD) finish();
  };

  const down = (e) => {
    if (revealed) return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    touched.current = true;
    last.current = pos(e);
    scratch(e);
  };
  const up = () => {
    last.current = null;
    if (!revealed && touched.current && progress() > THRESHOLD) finish();
  };

  const replay = () => {
    setRevealed(false);
    moves.current = 0;
    paint();
  };

  return (
    <section
      className="relative px-5 py-16 text-center"
      aria-labelledby="scratch-h"
    >
      <Confetti burst={burst} />
      <h2
        id="scratch-h"
        className="font-script text-5xl text-rosegold-700 sm:text-6xl"
      >
        A Little Surprise for You!
      </h2>
      <p className="mt-2 text-xl italic text-ink/80">
        Scratch gently to reveal our special day.
      </p>

      <div className="mx-auto mt-8 w-full max-w-sm">
        <div
          ref={wrap}
          className="invite-card relative aspect-[4/3.1] w-full overflow-hidden rounded-2xl"
          style={{
            boxShadow:
              "0 30px 60px -28px rgba(168,122,50,.7), 0 0 0 1px rgba(201,154,75,.5)",
          }}
        >
          {/* Content underneath (always in the DOM so screen readers can read it) */}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 px-5">
            <CalendarHeart
              className="text-rosegold"
              size={26}
              aria-hidden="true"
            />
            <p className="font-script gold-text text-5xl leading-none">
              {date.full}
            </p>
            <p className="font-serif text-2xl font-semibold text-rosegold-700">
              {date.day}
            </p>
            <p className="flex items-center gap-2 font-sans text-sm tracking-wide text-ink">
              <Clock3 size={15} aria-hidden="true" />
              {invitation.ceremony.timeLabel}
            </p>
            <p className="mt-2 text-lg italic leading-snug text-ink/85">
              {invitation.celebrationMessage}
            </p>
          </div>

          <motion.canvas
            ref={canvas}
            aria-hidden="true"
            className="absolute inset-0 h-full w-full cursor-grab"
            style={{
              touchAction: "none",
              pointerEvents: revealed ? "none" : "auto",
            }}
            animate={{ opacity: revealed ? 0 : 1 }}
            transition={{ duration: reduce ? 0 : 0.9 }}
            onPointerDown={down}
            onPointerMove={scratch}
            onPointerUp={up}
            onPointerCancel={up}
            onPointerLeave={up}
          />
          {revealed && !reduce && (
            <motion.div
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
              initial={{ opacity: 1 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 1.4 }}
            >
              {[...Array(8)].map((_, i) => (
                <motion.span
                  key={i}
                  initial={{ scale: 0, x: 0, y: 0 }}
                  animate={{
                    scale: [0, 1.2, 0],
                    x: Math.cos(i * 0.785) * 120,
                    y: Math.sin(i * 0.785) * 90,
                  }}
                  transition={{ duration: 1.2 }}
                  className="absolute"
                >
                  <Sparkle size={20} />
                </motion.span>
              ))}
            </motion.div>
          )}
        </div>

        <div className="mt-5 flex items-center justify-center gap-4 font-sans text-sm">
          {!revealed ? (
            <button
              onClick={finish}
              className="text-rosegold-700/80 underline-offset-4 hover:underline"
            >
              Reveal instantly
            </button>
          ) : (
            <button
              onClick={replay}
              className="btn-ghost inline-flex items-center gap-2 rounded-full px-5 py-2"
            >
              <RotateCcw size={15} aria-hidden="true" />
              Scratch again
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
