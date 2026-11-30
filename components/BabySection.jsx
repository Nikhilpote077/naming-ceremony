"use client";
import { motion, useReducedMotion } from "framer-motion";
import { Heart } from "lucide-react";
import { invitation } from "@/lib/invitation";
import { Flower, Sparkle } from "./Ornaments";
import Reveal from "./Reveal";

function SurpriseVeil() {
  const reduce = useReducedMotion();
  const drape =
    "repeating-linear-gradient(90deg, rgba(255,255,255,.35) 0 6px, rgba(255,255,255,0) 6px 14px), linear-gradient(180deg,#f9d0d9,#f4b6c2)";
  const sway = (dir) =>
    reduce
      ? {}
      : {
          animate: { skewX: [0, dir * 2.5, 0] },
          transition: { duration: 6, repeat: Infinity, ease: "easeInOut" },
        };
  const tie = {
    background: "radial-gradient(circle at 30% 30%,#f3e2b3,#b8893a)",
  };
  return (
    <div
      className="relative h-full w-full overflow-hidden"
      style={{
        background:
          "radial-gradient(circle at 50% 45%,#fffdf4 0%,#fff1d6 45%,#ffe3c9 100%)",
      }}
    >
      <motion.div
        className="absolute inset-y-0 left-0 w-[18%] rounded-br-[70%]"
        style={{
          background: drape,
          transformOrigin: "top",
          boxShadow: "6px 0 14px -6px rgba(143,74,85,.35)",
        }}
        {...sway(1)}
      />
      <motion.div
        className="absolute inset-y-0 right-0 w-[18%] rounded-bl-[70%]"
        style={{
          background: drape,
          transformOrigin: "top",
          boxShadow: "-6px 0 14px -6px rgba(143,74,85,.35)",
        }}
        {...sway(-1)}
      />
      <span
        className="absolute left-[12%] top-[58%] h-3 w-3 rounded-full"
        style={tie}
      />
      <span
        className="absolute right-[12%] top-[58%] h-3 w-3 rounded-full"
        style={tie}
      />
      {!reduce &&
        [
          [28, 18],
          [68, 24],
          [34, 74],
          [64, 70],
        ].map(([x, y], i) => (
          <motion.span
            key={i}
            className="absolute"
            style={{ left: `${x}%`, top: `${y}%` }}
            animate={{ opacity: [0, 1, 0], scale: [0.4, 1, 0.4] }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              delay: i * 0.7,
            }}
          >
            <Sparkle size={12} />
          </motion.span>
        ))}
      <div className="absolute inset-0 flex flex-col items-center justify-center px-8 text-center">
        <Heart
          size={26}
          className="fill-blush-300 text-rosegold"
          strokeWidth={1.5}
          aria-hidden="true"
        />
        <p className="gold-text mt-3 font-script text-3xl leading-tight">
          A sweet
          <br />
          secret
        </p>
        <p className="mt-2 text-base italic leading-snug text-ink/75">
          Meet her at the ceremony
        </p>
      </div>
    </div>
  );
}
export default function BabySection() {
  const reduce = useReducedMotion();
  const ring = ["#f4b6c2", "#ffd9c4", "#f9d0d9", "#d9a3a8"];
  return (
    <section className="relative px-6 py-16 text-center">
      <Reveal>
        <h2 className="font-script text-5xl text-rosegold-700 sm:text-6xl">
          Our Little Bundle of Joy
        </h2>
        <div className="relative mx-auto mt-10 h-[22rem] w-64 sm:w-72">
          {/* hearts */}
          {!reduce &&
            [0, 1, 2, 3, 4].map((i) => (
              <motion.span
                key={i}
                className="absolute bottom-10 text-blush-400"
                style={{ left: `${10 + i * 20}%` }}
                animate={{ y: [0, -150], opacity: [0, 1, 0], scale: [0.6, 1] }}
                transition={{
                  duration: 4 + i * 0.6,
                  repeat: Infinity,
                  delay: i * 0.9,
                  ease: "easeOut",
                }}
              >
                <Heart
                  size={14}
                  className="fill-blush-300"
                  aria-hidden="true"
                />
              </motion.span>
            ))}
          <div
            className="absolute inset-3 overflow-hidden rounded-t-[999px] rounded-b-3xl"
            style={{
              boxShadow:
                "0 0 0 3px #e9cf92, 0 0 0 8px #fffaf0, 0 0 0 9px rgba(201,154,75,.6), 0 30px 50px -25px rgba(143,74,85,.5)",
            }}
          >
            {invitation.photoUrl ? (
              <img
                src={invitation.photoUrl}
                alt="Our little princess"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            ) : (
              <SurpriseVeil />
            )}
          </div>
          {[...Array(11)].map((_, i) => {
            const ang = Math.PI * (1 - i / 10);
            const x = 50 + Math.cos(ang) * 49,
              y = 38 - Math.sin(ang) * 36;
            return (
              <Flower
                key={i}
                size={i % 3 === 0 ? 36 : 28}
                petal={ring[i % 4]}
                className="absolute"
                style={{ left: `calc(${x}% - 16px)`, top: `calc(${y}% - 8px)` }}
              />
            );
          })}
          <span className="absolute -right-3 top-8">
            <Sparkle size={18} />
          </span>
          <span className="absolute -left-2 bottom-20">
            <Sparkle size={14} />
          </span>
        </div>
        <p className="mx-auto mt-8 max-w-sm text-xl italic leading-relaxed text-ink">
          Little hands, tiny feet, and endless love. She has filled our hearts
          with happiness.
        </p>
      </Reveal>
    </section>
  );
}
