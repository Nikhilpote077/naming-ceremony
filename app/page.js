"use client";
import { useEffect, useRef, useState } from "react";
import { createMusic } from "@/lib/music";
import { invitation } from "@/lib/invitation";
import Envelope from "@/components/Envelope";
import Floaters from "@/components/Floaters";
import Hero from "@/components/Hero";
import ScratchCard from "@/components/ScratchCard";
import Countdown from "@/components/Countdown";
import BabySection from "@/components/BabySection";
import Details from "@/components/Details";
import Final from "@/components/Final";
import { MusicToggle, BackToTop } from "@/components/Controls";

export default function Page() {
  const [opened, setOpened] = useState(false);
  const [ready, setReady] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const music = useRef(null);
  const resumeRef = useRef(false);

  useEffect(() => {
    document.body.style.overflow = ready ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [ready]);

  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) {
        if (music.current?.isPlaying()) {
          resumeRef.current = true;
          music.current.stop();
          setMusicOn(false);
        }
      } else if (resumeRef.current) {
        resumeRef.current = false;
        music.current
          .start()
          .then(() => setMusicOn(true))
          .catch(() => {});
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      music.current?.stop();
    };
  }, []);

  const startMusic = () => {
    music.current ||= createMusic(invitation.music.volume);
    music.current
      .start()
      .then(() => setMusicOn(true))
      .catch(() => setMusicOn(false));
  };
  const toggleMusic = () => {
    music.current ||= createMusic(invitation.music.volume);
    if (musicOn) {
      music.current.stop();
      setMusicOn(false);
    } else startMusic();
  };

  return (
    <>
      <Envelope
        onOpen={() => {
          setOpened(true);
          startMusic();
        }}
        onDone={() => setReady(true)}
      />
      {opened && (
        <>
          <Floaters />
          <MusicToggle on={musicOn} toggle={toggleMusic} />
          <main className="relative z-10 mx-auto max-w-3xl">
            <Hero />
            <ScratchCard />
            <Countdown />
            <BabySection />
            <Details />
            <Final />
          </main>
          <BackToTop />
        </>
      )}
    </>
  );
}
