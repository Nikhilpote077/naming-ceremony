"use client";
import { useState } from "react";
import { Check, Link2, MessageCircle } from "lucide-react";
import { invitation, shareText } from "@/lib/invitation";
import { Divider, Flower, Butterfly } from "./Ornaments";
import Reveal from "./Reveal";

export default function Final() {
  const [copied, setCopied] = useState(false);
  const url = () => (typeof window !== "undefined" ? window.location.href : "");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url());
    } catch {
      const t = document.createElement("textarea");
      t.value = url();
      document.body.appendChild(t);
      t.select();
      document.execCommand("copy");
      t.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };
  const wa = () =>
    window.open(
      `https://wa.me/?text=${encodeURIComponent(shareText(url()))}`,
      "_blank",
      "noopener,noreferrer",
    );

  return (
    <section
      className="relative overflow-hidden px-6 pb-24 pt-16 text-center"
      style={{ background: "linear-gradient(180deg,transparent,#fde8ec 70%)" }}
    >
      <Reveal>
        <div
          className="mb-4 flex items-center justify-center gap-3"
          aria-hidden="true"
        >
          <Flower size={34} />
          <Butterfly size={44} />
          <Flower size={34} petal="#ffd9c4" />
        </div>
        <h2 className="gold-text mx-auto max-w-md font-script text-5xl leading-[1.15] sm:text-6xl">
          Your Presence Will Make Our Day More Special
        </h2>
        <p className="mx-auto mt-5 max-w-md text-xl leading-relaxed text-ink">
          With love, laughter, and countless blessings, we look forward to
          celebrating this beautiful occasion with you.
        </p>
        <Divider />
        <p className="text-lg italic text-ink/80">With all our love,</p>
        <p className="font-script text-5xl text-rosegold-700">
          {invitation.parents.father} &amp; {invitation.parents.mother}
        </p>
        <p className="mt-6 text-lg italic text-ink/75">
          May she always be wrapped in love and blessings.
        </p>
        <p className="mt-4 font-sans text-xs tracking-[0.3em] text-champagne-600">
          {invitation.blessings.closing}
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={wa}
            className="btn-gold inline-flex items-center gap-2 rounded-full px-6 py-3"
          >
            <MessageCircle size={17} aria-hidden="true" />
            Share on WhatsApp
          </button>
          <button
            onClick={copy}
            className="btn-ghost inline-flex items-center gap-2 rounded-full px-6 py-3"
            aria-live="polite"
          >
            {copied ? (
              <Check size={17} aria-hidden="true" />
            ) : (
              <Link2 size={17} aria-hidden="true" />
            )}
            {copied ? "Link copied" : "Copy invitation link"}
          </button>
        </div>

        {invitation.credit?.text && (
          <p className="mt-14 font-sans text-[10px] tracking-[0.25em] text-ink/40">
            {invitation.credit.url ? (
              <a
                href={invitation.credit.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-rosegold"
              >
                {invitation.credit.text}
              </a>
            ) : (
              invitation.credit.text
            )}
          </p>
        )}
      </Reveal>
    </section>
  );
}
