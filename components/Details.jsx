"use client";
import { motion, useReducedMotion } from "framer-motion";
import {
  CalendarDays,
  Clock3,
  MapPin,
  Navigation,
  Sparkles,
  Flower2,
  HeartHandshake,
  Camera,
  UtensilsCrossed,
} from "lucide-react";
import { invitation, formatDate, mapsUrl, mapEmbedUrl } from "@/lib/invitation";
import { Corner, Divider } from "./Ornaments";
import Reveal from "./Reveal";

const ICONS = { Sparkles, Flower2, HeartHandshake, Camera, UtensilsCrossed };

export default function Details() {
  const reduce = useReducedMotion();
  const date = formatDate();
  const { parents, grandparents, venue, ceremony, timeline } = invitation;
  return (
    <section className="px-5 py-16">
      <Reveal>
        <div className="invite-card relative mx-auto max-w-md rounded-3xl px-7 pb-10 pt-14 text-center">
          <Corner className="left-1 top-1" />
          <Corner className="right-1 top-1 [transform:scaleX(-1)]" />
          <p className="font-sans text-xs tracking-[0.3em] text-champagne-600">
            {invitation.blessings.top}
          </p>
          <h2 className="gold-text mt-2 font-script text-5xl">
            {invitation.blessings.ceremonyTitle}
          </h2>
          <p className="mt-4 text-lg italic text-ink/80">
            Together with their families
          </p>
          <p className="mt-1 font-script text-5xl text-rosegold-700">
            {parents.father} &amp; {parents.mother}
          </p>
          {grandparents?.length > 0 && (
            <p className="mt-2 text-base text-ink/75">
              with blessings of {grandparents.join(" and ")}
            </p>
          )}
          <Divider />
          <p className="text-xl">
            request the joy of your company at the naming ceremony of their
            little princess
          </p>
          <dl className="mt-7 space-y-4 text-left font-sans text-[15px]">
            {[
              [CalendarDays, "Date", `${date.day}, ${date.full}`],
              [Clock3, "Time", ceremony.timeLabel],
              [MapPin, venue.name, venue.address],
            ].map(([I, k, v]) => (
              <div key={k} className="flex items-start gap-4">
                <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-full bg-blush-100 text-rosegold">
                  <I size={18} aria-hidden="true" />
                </span>
                <div>
                  <dt className="font-serif text-xl font-semibold leading-tight text-rosegold-700">
                    {k}
                  </dt>
                  <dd className="text-ink/85">{v}</dd>
                </div>
              </div>
            ))}
          </dl>
          <a
            href={mapsUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold mt-8 inline-flex items-center gap-2 rounded-full px-7 py-3.5"
          >
            <Navigation size={17} aria-hidden="true" /> Get Directions
          </a>
          <div className="mt-6 overflow-hidden rounded-2xl border border-champagne-400/60 shadow-md">
            <iframe
              title={`Map showing ${venue.name}`}
              src={mapEmbedUrl()}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-56 w-full border-0"
              allowFullScreen
            />
          </div>
        </div>
      </Reveal>

      <div className="mx-auto mt-16 max-w-md">
        <Reveal>
          <h2 className="text-center font-script text-5xl text-rosegold-700">
            The Celebration
          </h2>
        </Reveal>
        <ol className="relative mt-8 ml-4">
          <motion.span
            aria-hidden="true"
            className="absolute left-5 top-2 h-[calc(100%-1rem)] w-px origin-top bg-gradient-to-b from-champagne-500 to-blush-300"
            initial={reduce ? false : { scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.6, ease: "easeOut" }}
          />
          {timeline.map((t, i) => {
            const I = ICONS[t.icon] || Sparkles;
            return (
              <motion.li
                key={t.title}
                className="relative flex items-start gap-5 pb-7 last:pb-0"
                initial={reduce ? false : { opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
              >
                <span className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-champagne-400 bg-ivory text-rosegold shadow-sm">
                  <I size={18} aria-hidden="true" />
                </span>
                <div className="pt-0.5">
                  <p className="font-serif text-xl font-semibold leading-tight text-ink">
                    {t.title}
                  </p>
                  <p className="font-sans text-sm text-ink/65">{t.note}</p>
                </div>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
