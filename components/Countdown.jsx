"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { PartyPopper } from "lucide-react";
import { ceremonyDate } from "@/lib/invitation";
import Reveal from "./Reveal";

function Unit({ value, label, reduce }) {
  const text = String(value).padStart(2, "0");
  return (
    <div className="flex flex-col items-center">
      <div className="invite-card relative flex h-20 w-[4.2rem] items-center justify-center overflow-hidden rounded-xl sm:h-24 sm:w-20">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={text}
            initial={reduce ? false : { y: -22, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reduce ? undefined : { y: 22, opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="gold-text font-serif text-4xl font-semibold tabular-nums sm:text-5xl"
          >
            {text}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="mt-2 font-sans text-xs tracking-wider text-ink/70">{label}</span>
    </div>
  );
}

export default function Countdown() {
  const reduce = useReducedMotion();
  const [now, setNow] = useState(null);
  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const diff = now === null ? null : Math.max(0, ceremonyDate().getTime() - now);
  const s = Math.floor((diff ?? 0) / 1000);
  const parts = [
    [Math.floor(s / 86400), "Days"], [Math.floor((s % 86400) / 3600), "Hours"],
    [Math.floor((s % 3600) / 60), "Minutes"], [s % 60, "Seconds"],
  ];

  return (
    <section className="px-5 py-10 text-center" aria-label="Countdown to the ceremony">
      <Reveal>
        <p className="font-script text-4xl text-rosegold-700">Counting the moments</p>
        {diff === 0 ? (
          <div role="status" className="mx-auto mt-5 max-w-sm">
            <PartyPopper className="mx-auto text-champagne-500" size={34} aria-hidden="true" />
            <p className="gold-text mt-2 font-script text-5xl">Today is the day!</p>
            <p className="mt-1 text-xl italic">Our little princess&apos;s big celebration begins now.</p>
          </div>
        ) : (
          <div className="mt-6 flex justify-center gap-2.5 sm:gap-4" role="timer" aria-live="off">
            {parts.map(([v, l]) => <Unit key={l} value={diff === null ? 0 : v} label={l} reduce={reduce} />)}
          </div>
        )}
      </Reveal>
    </section>
  );
}
