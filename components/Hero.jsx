"use client";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Heart } from "lucide-react";
import { invitation } from "@/lib/invitation";
import { Flower, Butterfly, Sparkle, Divider } from "./Ornaments";

/* Flower garland draped across the top of the screen */
function Garland() {
  const reduce = useReducedMotion();
  const colors = ["#f4b6c2", "#ffd9c4", "#f9d0d9", "#d9a3a8"];
  const N = 11;
  return (
    <motion.div
      aria-hidden="true"
      className="absolute inset-x-0 top-0 z-[2] h-14"
      initial={reduce ? false : { y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
    >
      <svg
        viewBox="0 0 100 56"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        <path
          d="M0 6 Q 50 86 100 6"
          fill="none"
          stroke="#c99a4b"
          strokeWidth="1.2"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      {Array.from({ length: N }, (_, i) => {
        const t = i / (N - 1);
        const size = i % 2 === 0 ? 30 : 40;
        return (
          <Flower
            key={i}
            size={size}
            petal={colors[i % 4]}
            className="absolute"
            style={{
              left: `${t * 100}%`,
              top: `${6 + 160 * t * (1 - t)}px`,
              marginLeft: -size / 2,
              marginTop: -size / 2,
            }}
          />
        );
      })}
    </motion.div>
  );
}

/* Hanging baby mobile: a gold ring with five swaying charms */
const CHARMS = [
  { x: 3, len: 58, el: <Flower size={34} petal="#ffd9c4" /> },
  { x: 27, len: 100, el: <Butterfly size={40} /> },
  {
    x: 50,
    len: 140,
    el: (
      <Heart
        size={30}
        className="fill-blush-300 text-rosegold"
        strokeWidth={1.5}
      />
    ),
  },
  { x: 73, len: 88, el: <Sparkle size={28} /> },
  { x: 97, len: 52, el: <Flower size={34} petal="#f4b6c2" /> },
];

function BabyMobile() {
  const reduce = useReducedMotion();
  const sway = (dur, deg) =>
    reduce
      ? {}
      : {
          animate: { rotate: [-deg, deg] },
          transition: {
            duration: dur,
            repeat: Infinity,
            repeatType: "mirror",
            ease: "easeInOut",
          },
        };
  return (
    <motion.div
      aria-hidden="true"
      className="relative mx-auto h-[250px] w-[290px]"
      initial={reduce ? false : { y: -140, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 60, damping: 11, delay: 0.5 }}
    >
      <div className="absolute left-1/2 top-0 h-8 w-px -translate-x-1/2 bg-champagne-500" />
      <motion.div
        className="absolute inset-x-0 top-8"
        style={{ transformOrigin: "50% 0" }}
        {...sway(4.5, 1.6)}
      >
        <div
          className="h-3 w-full rounded-full"
          style={{
            border: "2px solid #c99a4b",
            background: "linear-gradient(180deg,#fff6dc,#e9cf92)",
            boxShadow: "0 6px 12px -6px rgba(168,122,50,.6)",
          }}
        />
        {CHARMS.map((c, i) => (
          <div
            key={i}
            className="absolute top-2 -translate-x-1/2"
            style={{ left: `${c.x}%` }}
          >
            <motion.div
              className="flex flex-col items-center"
              style={{ transformOrigin: "50% 0" }}
              {...sway(3 + i * 0.45, 5)}
            >
              <span
                className="block w-px bg-champagne-500"
                style={{ height: c.len }}
              />
              <span className="-mt-0.5 block">{c.el}</span>
            </motion.div>
          </div>
        ))}
      </motion.div>
    </motion.div>
  );
}

/* Satin bow */
function Bow() {
  return (
    <svg
      viewBox="0 0 120 64"
      width="92"
      className="mx-auto drop-shadow-sm"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="bw" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f9d0d9" />
          <stop offset="1" stopColor="#ea94a6" />
        </linearGradient>
      </defs>
      <path
        d="M56 34L36 60l15-5 4 7z"
        fill="url(#bw)"
        stroke="#d9a3a8"
        strokeWidth=".8"
      />
      <path
        d="M64 34L84 60l-15-5-4 7z"
        fill="url(#bw)"
        stroke="#d9a3a8"
        strokeWidth=".8"
      />
      <path
        d="M60 30C40 6 8 4 10 28c2 22 36 12 50 2z"
        fill="url(#bw)"
        stroke="#d9a3a8"
        strokeWidth=".8"
      />
      <path
        d="M60 30C80 6 112 4 110 28c-2 22-36 12-50 2z"
        fill="url(#bw)"
        stroke="#d9a3a8"
        strokeWidth=".8"
      />
      <ellipse
        cx="60"
        cy="30"
        rx="8"
        ry="9"
        fill="#e9cf92"
        stroke="#c99a4b"
        strokeWidth=".8"
      />
    </svg>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();
  const up = (d) => ({
    initial: reduce ? false : { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1, delay: d, ease: [0.22, 1, 0.36, 1] },
  });

  return (
    <section className="relative flex min-h-[100svh] flex-col items-center overflow-hidden px-6 pb-10 pt-[44px] text-center">
      <Garland />
      {/* soft glow behind the mobile */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-24 h-72 w-72 -translate-x-1/2 rounded-full bg-blush-200/60 blur-3xl"
      />

      <BabyMobile />
      <motion.div {...up(1.2)} className="mt-3">
        <p className="font-sans text-xs tracking-[0.3em] text-champagne-600 sm:text-sm">
          {invitation.blessings.top}
        </p>
        <p className="mt-1 font-serif text-xl italic text-rosegold-700">
          {invitation.blessings.ceremonyTitle}
        </p>
      </motion.div>
      <motion.h1
        {...up(1.3)}
        className="gold-text mt-2 max-w-xl font-script text-5xl leading-[1.2] sm:text-7xl"
      >
        A Little Star Has Made Our World Brighter
      </motion.h1>
      <motion.p
        {...up(1.6)}
        className="mt-5 max-w-md text-xl leading-relaxed text-ink sm:text-2xl"
      >
        With immense joy and love, we invite you to celebrate a special
        milestone in our little princess&apos;s life.
      </motion.p>

      <motion.div {...up(1.9)} className="mt-7">
        <Bow />
        <p className="mt-1 text-lg italic text-rosegold-700">with love from</p>
        <p className="font-script text-5xl text-rosegold-700">
          {invitation.parents.father} &amp; {invitation.parents.mother}
        </p>
        <Divider />
      </motion.div>

      <motion.div
        {...up(2.2)}
        className="mt-2 text-champagne-600"
        aria-hidden="true"
      >
        <motion.div
          animate={reduce ? undefined : { y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown size={28} />
        </motion.div>
      </motion.div>
    </section>
  );
}
