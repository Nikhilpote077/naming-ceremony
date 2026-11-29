// Original, royalty-free generative music (Web Audio API). No audio file, no licensing risk.
// Raga Bhoopali scale (C D E G A) with soft piano plucks, a flute-like lead and a tanpura-style drone.
import { invitation } from "./invitation";

function createGenerated(volume) {
  let ctx,
    master,
    wet,
    timer,
    playing = false,
    nextTime = 0,
    bar = 0;
  const S = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25];
  const BEAT = 0.95;
  const patterns = [
    [0, 2, 3, 2, 4, 3, 2, 1],
    [0, 3, 4, 3, 2, 3, 1, 2],
    [1, 2, 4, 5, 4, 3, 2, 3],
    [0, 2, 1, 2, 3, 2, 1, 0],
  ];

  const impulse = () => {
    const len = Math.floor(ctx.sampleRate * 2.8),
      buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = buf.getChannelData(c);
      for (let i = 0; i < len; i++)
        d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6);
    }
    return buf;
  };

  const init = () => {
    const AC = window.AudioContext || window.webkitAudioContext;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);
    const rev = ctx.createConvolver();
    rev.buffer = impulse();
    wet = ctx.createGain();
    wet.gain.value = 0.5;
    wet.connect(rev);
    rev.connect(master);
  };

  const tone = (f, t, dur, type, peak, attack = 0.02, vib = 0) => {
    const o = ctx.createOscillator(),
      g = ctx.createGain();
    o.type = type;
    o.frequency.value = f;
    if (vib) {
      const l = ctx.createOscillator(),
        lg = ctx.createGain();
      l.frequency.value = 5;
      lg.gain.value = vib;
      l.connect(lg);
      lg.connect(o.frequency);
      l.start(t);
      l.stop(t + dur + 0.2);
    }
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g);
    g.connect(master);
    g.connect(wet);
    o.start(t);
    o.stop(t + dur + 0.2);
  };

  const scheduleBar = (t) => {
    const p = patterns[bar % patterns.length];
    p.forEach((n, i) => {
      const tt = t + i * (BEAT / 2);
      tone(S[n] / 2, tt, 2.2, "triangle", 0.22, 0.01);
      tone(S[n], tt, 1.4, "sine", 0.1, 0.01);
    });
    if (bar % 2 === 0) {
      tone(130.81, t, BEAT * 8, "sine", 0.1, 1.2);
      tone(196.0, t + 0.2, BEAT * 8, "sine", 0.06, 1.4);
    }
    const mel = bar % 4 < 2 ? [4, 5, 4, 3] : [3, 2, 4, 3];
    [0, 1.8, 3.2, 5.2].forEach((off, i) => {
      if (bar % 4 === 3 && i > 1) return;
      tone(
        S[mel[i]] * 2,
        t + (off * BEAT) / 1.6,
        BEAT * 1.9,
        "sine",
        0.12,
        0.18,
        4,
      );
    });
    bar++;
  };

  const loop = () => {
    if (!playing) return;
    while (nextTime < ctx.currentTime + 2) {
      scheduleBar(nextTime);
      nextTime += BEAT * 4;
    }
    timer = setTimeout(loop, 500);
  };

  return {
    isPlaying: () => playing,
    async start() {
      if (!ctx) init();
      await ctx.resume();
      playing = true;
      nextTime = ctx.currentTime + 0.1;
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(volume, ctx.currentTime, 0.8);
      clearTimeout(timer);
      loop();
    },
    stop() {
      if (!ctx) return;
      playing = false;
      clearTimeout(timer);
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(0, ctx.currentTime, 0.25);
      setTimeout(() => {
        if (!playing) ctx.suspend();
      }, 1200);
    },
  };
}

function createFilePlayer(src, volume, startAt = 0) {
  let audio,
    playing = false;
  return {
    isPlaying: () => playing,
    async start() {
      if (!audio) {
        audio = new Audio(src);
        audio.preload = "auto";
        audio.currentTime = startAt;
        audio.addEventListener(
          "loadedmetadata",
          () => {
            if (audio.currentTime < startAt) audio.currentTime = startAt;
          },
          { once: true },
        );
        // loop back to the start point, not to 0:00
        audio.addEventListener("ended", () => {
          audio.currentTime = startAt;
          audio.play();
        });
      }
      audio.volume = volume;
      await audio.play();
      playing = true;
    },
    stop() {
      if (audio) audio.pause();
      playing = false;
    },
  };
}

export function createMusic(volume = 0.18) {
  const { file, startAt } = invitation.music;
  return file
    ? createFilePlayer(file, volume, startAt || 0)
    : createGenerated(volume);
}
