"use client";
import { motion, useReducedMotion } from "framer-motion";
import { Baby, Heart } from "lucide-react";
import { invitation } from "@/lib/invitation";
import { Flower, Sparkle } from "./Ornaments";
import Reveal from "./Reveal";

export default function BabySection() {
  const reduce = useReducedMotion();
  const ring = ["#f4b6c2", "#ffd9c4", "#f9d0d9", "#d9a3a8"];
  return (
    <section className="relative px-6 py-16 text-center">
      <Reveal>
        <h2 className="font-script text-5xl text-rosegold-700 sm:text-6xl">Our Little Bundle of Joy</h2>
        <div className="relative mx-auto mt-10 h-[22rem] w-64 sm:w-72">
          {/* hearts */}
          {!reduce && [0, 1, 2, 3, 4].map((i) => (
            <motion.span key={i} className="absolute bottom-10 text-blush-400" style={{ left: `${10 + i * 20}%` }}
              animate={{ y: [0, -150], opacity: [0, 1, 0], scale: [0.6, 1] }}
              transition={{ duration: 4 + i * 0.6, repeat: Infinity, delay: i * 0.9, ease: "easeOut" }}>
              <Heart size={14} className="fill-blush-300" aria-hidden="true" />
            </motion.span>
          ))}
          <div className="absolute inset-3 overflow-hidden rounded-t-[999px] rounded-b-3xl" style={{ boxShadow: "0 0 0 3px #e9cf92, 0 0 0 8px #fffaf0, 0 0 0 9px rgba(201,154,75,.6), 0 30px 50px -25px rgba(143,74,85,.5)" }}>
            {invitation.photoUrl ? (
              <img src={invitation.photoUrl} alt="Our little princess" loading="lazy" className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-2" style={{ background: "linear-gradient(170deg,#fde8ec,#ffe9dc)" }}>
                <Baby size={54} className="text-rosegold-300" aria-hidden="true" />
                <span className="font-script text-3xl text-rosegold">Her photo here</span>
              </div>
            )}
          </div>
          {[...Array(11)].map((_, i) => {
            const ang = Math.PI * (1 - i / 10);
            const x = 50 + Math.cos(ang) * 49, y = 38 - Math.sin(ang) * 36;
            return <Flower key={i} size={i % 3 === 0 ? 36 : 28} petal={ring[i % 4]} className="absolute" style={{ left: `calc(${x}% - 16px)`, top: `calc(${y}% - 8px)` }} />;
          })}
          <span className="absolute -right-3 top-8"><Sparkle size={18} /></span>
          <span className="absolute -left-2 bottom-20"><Sparkle size={14} /></span>
        </div>
        <p className="mx-auto mt-8 max-w-sm text-xl italic leading-relaxed text-ink">
          Little hands, tiny feet, and endless love. She has filled our hearts with happiness.
        </p>
      </Reveal>
    </section>
  );
}
