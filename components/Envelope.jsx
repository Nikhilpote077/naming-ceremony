"use client";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Heart } from "lucide-react";
import { Flower, Sparkle } from "./Ornaments";
import { invitation } from "@/lib/invitation";

export default function Envelope({ onOpen, onDone }) {
  const [stage, setStage] = useState("closed");
  const reduce = useReducedMotion();

  const open = () => {
    if (stage !== "closed") return;
    onOpen?.(); // runs inside the click, so music can start legally
    setStage("opening");
    setTimeout(
      () => {
        setStage("done");
        onDone?.();
      },
      reduce ? 200 : 2600,
    );
  };
  const opened = stage !== "closed";
  const d = (s) => (reduce ? 0 : s);

  return (
    <AnimatePresence>
      {stage !== "done" && (
        <motion.div
          key="env"
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: d(0.7) }}
          className="fixed inset-0 z-[60] flex flex-col items-center justify-center overflow-hidden px-6"
          style={{
            background:
              "radial-gradient(circle at 50% 35%, #fff5f6, #fde8ec 55%, #f8c4a8 140%)",
          }}
        >
          <Flower size={150} className="absolute -left-10 -top-8 opacity-80" />
          <Flower
            size={110}
            petal="#ffd9c4"
            className="absolute -right-8 top-16 opacity-80"
          />
          <Flower
            size={130}
            petal="#f9d0d9"
            className="absolute -bottom-10 -right-6 opacity-80"
          />
          <Flower size={90} className="absolute -bottom-6 left-6 opacity-70" />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: opened ? 0 : 1, y: 0 }}
            transition={{ duration: d(0.9) }}
            className="relative text-center"
          >
            <p className="mb-3 font-sans text-xs tracking-[0.3em] text-champagne-600 sm:text-sm">
              {invitation.blessings.top}
            </p>
            <h1 className="font-script text-5xl leading-tight text-rosegold-700 sm:text-6xl">
              A Little Princess Has Arrived!
            </h1>
            <p className="mt-2 text-xl italic text-ink/80 sm:text-2xl">
              A tiny blessing, a lifetime of love.
            </p>
          </motion.div>

          {/* Envelope */}
          <div
            className="relative mt-10 w-[min(84vw,360px)] [perspective:1000px]"
            style={{ aspectRatio: "4 / 3" }}
          >
            <div
              className="absolute inset-0 rounded-md"
              style={{
                background: "linear-gradient(145deg,#f9d0d9,#f4b6c2)",
                boxShadow: "0 30px 50px -25px rgba(143,74,85,.55)",
              }}
            />
            <motion.div
              className="invite-card absolute inset-x-[7%] top-[6%] z-[2] flex h-[85%] flex-col items-center justify-center rounded-sm text-center"
              animate={{ y: opened ? "-62%" : "0%" }}
              transition={{
                delay: d(0.7),
                duration: d(1.1),
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <Sparkle size={16} />
              <p className="font-script text-3xl gold-text">
                You&apos;re Invited
              </p>
              <p className="text-sm italic text-ink/70">
                {invitation.blessings.ceremonyTitle}
              </p>
            </motion.div>
            <div
              className="absolute inset-0 z-[3] rounded-md"
              style={{
                background: "linear-gradient(145deg,#fde8ec,#f9d0d9)",
                clipPath: "polygon(0 0,50% 55%,100% 0,100% 100%,0 100%)",
                filter: "drop-shadow(0 -2px 3px rgba(143,74,85,.15))",
              }}
            />
            <div
              className="absolute inset-0 z-[3] rounded-md"
              style={{
                background: "linear-gradient(0deg,#f4b6c2,#fde8ec)",
                clipPath: "polygon(0 100%,50% 40%,100% 100%)",
              }}
            />
            <motion.div
              className="absolute inset-x-0 top-0 h-[58%]"
              style={{
                transformOrigin: "top",
                background: "linear-gradient(180deg,#f4b6c2,#fbd9df)",
                clipPath: "polygon(0 0,100% 0,50% 100%)",
                backfaceVisibility: "hidden",
              }}
              animate={{
                rotateX: opened ? 180 : 0,
                zIndex: opened ? [4, 4, 1] : 4,
              }}
              transition={{ duration: d(0.9), ease: "easeInOut" }}
            />
            <motion.button
              type="button"
              onClick={open}
              disabled={opened}
              aria-label="Open invitation"
              className="absolute z-[5] grid h-14 w-14 cursor-pointer place-items-center rounded-full"
              style={{
                left: "50%",
                top: "56%",
                x: "-50%",
                y: "-50%",
                background:
                  "radial-gradient(circle at 30% 30%,#e9cf92,#b8893a)",
                boxShadow: "0 6px 14px rgba(120,80,30,.4)",
              }}
              animate={{ scale: opened ? 0 : 1, opacity: opened ? 0 : 1 }}
              whileTap={{ scale: 0.9 }}
              transition={{ duration: d(0.4) }}
            >
              {!opened && (
                <span
                  aria-hidden="true"
                  className="absolute inset-0 animate-ping rounded-full border-2 border-champagne-300 [animation-duration:2s]"
                />
              )}
              <Heart
                size={22}
                className="fill-rosegold-700 text-rosegold-700"
              />
            </motion.button>
          </div>

          <motion.button
            onClick={open}
            disabled={opened}
            animate={{ opacity: opened ? 0 : 1, y: opened ? 10 : 0 }}
            whileTap={{ scale: 0.96 }}
            className="btn-gold mt-12 rounded-full px-9 py-4 text-base"
          >
            Open Invitation
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
