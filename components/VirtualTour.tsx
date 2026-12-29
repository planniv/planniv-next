"use client";

import { ChevronLeft, ChevronRight, Maximize, Pause, Play } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { SOUND_NAMES, type SoundStyle } from "@/lib/ambient";
import { tourStops, TOUR_END_LINE } from "@/lib/content";
import { useAmbient } from "@/lib/useAmbient";
import { EnquiryButton } from "./EnquiryProvider";

const n = tourStops.length;
const rooms = [...new Set(tourStops.map((s) => s.room))];
const KEN_BURNS = [[1.5, -0.6], [-1.6, 0.6], [1, 0.8], [-1, -0.8]] as const;
const pill = "min-h-[38px] border border-ivory/50 bg-char/65 px-3 py-1.5 text-[0.66rem] uppercase tracking-[0.13em] backdrop-blur transition hover:bg-gold hover:text-char aria-pressed:border-gold aria-pressed:bg-gold aria-pressed:text-char sm:px-3.5 sm:py-2 sm:text-[0.7rem]";
const ctl = "grid size-11 cursor-pointer place-items-center border border-ivory/50 bg-char/65 backdrop-blur transition hover:border-gold hover:bg-gold hover:text-char";

/** Guided walkthrough: cinematic slides, ambient sound, optional voice-over and a closing logo card. */
export function VirtualTour() {
  const reduce = useReducedMotion();
  const stage = useRef<HTMLDivElement>(null);
  const started = useRef(false);
  const touchX = useRef<number | null>(null);

  const [cur, setCur] = useState(-1); // -1 not started, n = end card
  const [playing, setPlaying] = useState(false);
  const [inView, setInView] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [style, setStyle] = useState<SoundStyle>(0);
  const [voiceOn, setVoiceOn] = useState(false);
  const [canSpeak, setCanSpeak] = useState(false);
  const [canFullscreen, setCanFullscreen] = useState(false);

  const dur = voiceOn ? 8000 : 5500;
  const stop = cur >= 0 && cur < n ? tourStops[cur] : null;
  const room = stop ? rooms.indexOf(stop.room) : -1;
  const { unlock } = useAmbient({ on: musicOn && inView, style, room });

  useEffect(() => {
    setCanSpeak("speechSynthesis" in window);
    setCanFullscreen(document.fullscreenEnabled);
  }, []);

  // Start automatically the first time the tour is mostly on screen.
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          setCur(0);
          setPlaying(!reduce);
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduce]);

  // Advance to the next view; stop on the end card.
  useEffect(() => {
    if (!playing || cur < 0) return;
    if (cur === n) {
      setPlaying(false);
      return;
    }
    const t = setTimeout(() => setCur((c) => c + 1), dur);
    return () => clearTimeout(t);
  }, [playing, cur, dur]);

  // Voice-over
  useEffect(() => {
    if (!canSpeak) return;
    const synth = window.speechSynthesis;
    synth.cancel();
    if (!voiceOn || !inView || cur < 0) return;
    const u = new SpeechSynthesisUtterance(cur === n ? TOUR_END_LINE : tourStops[cur].line);
    u.rate = 0.95;
    u.lang = "en-GB";
    synth.speak(u);
    return () => synth.cancel();
  }, [voiceOn, inView, cur, canSpeak]);

  const go = (i: number) => setCur(((i % (n + 1)) + (n + 1)) % (n + 1));
  const togglePlay = () => {
    if (cur === n) {
      setCur(0);
      setPlaying(!reduce);
    } else setPlaying((p) => !p);
  };
  const replay = () => {
    setCur(0);
    setPlaying(!reduce);
  };
  const kb = KEN_BURNS[Math.max(cur, 0) % KEN_BURNS.length];

  return (
    <div>
      <div
        ref={stage}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Virtual home tour. Use left and right arrow keys to move between views."
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") go(cur - 1);
          else if (e.key === "ArrowRight") go(cur + 1);
          else if (e.key === " ") {
            e.preventDefault();
            togglePlay();
          }
        }}
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const d = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(d) > 45) go(cur + (d < 0 ? 1 : -1));
          touchX.current = null;
        }}
        className="relative mt-9 aspect-[4/5] min-h-[430px] overflow-hidden bg-black text-ivory outline-offset-4 sm:mt-11 sm:aspect-[16/9] sm:min-h-0 [&:fullscreen]:aspect-auto [&:fullscreen]:h-screen [&:fullscreen]:w-screen"
      >
        <AnimatePresence initial={false}>
          {stop && (
            <motion.div key={cur} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 1 }} transition={{ duration: 1.2 }}>
              <motion.div
                className="absolute inset-0"
                initial={{ scale: 1.02, x: "0%", y: "0%" }}
                animate={reduce ? undefined : { scale: 1.13, x: `${kb[0]}%`, y: `${kb[1]}%` }}
                transition={{ duration: (dur + 1800) / 1000, ease: "linear" }}
              >
                <Image src={stop.src} alt={`${stop.room}: ${stop.view}`} fill sizes="(min-width:1280px) 1200px, 100vw" className="object-cover" />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
        <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-char/25 via-transparent via-30% to-char/85" />

        {stop && (
          <div className="absolute bottom-[118px] inset-x-[clamp(16px,3vw,44px)] z-[2] sm:bottom-[clamp(44px,6vw,80px)] sm:right-auto sm:max-w-[65%]" aria-live="polite">
            <small className="block text-[0.68rem] uppercase tracking-[0.24em] text-gold">{stop.room} · {cur + 1} / {n}</small>
            <b className="mt-1.5 block font-serif text-[clamp(1.45rem,3.6vw,3.1rem)] font-medium leading-[1.08]">{stop.view}</b>
            <p className="mt-1.5 line-clamp-2 max-w-[440px] text-xs text-ivory/75 sm:text-sm">{stop.line}</p>
          </div>
        )}

        {/* Closing card with logo */}
        <motion.div
          className="absolute inset-0 z-[4] flex items-center justify-center bg-char/90 p-5 text-center"
          initial={false}
          animate={{ opacity: cur === n ? 1 : 0 }}
          transition={{ duration: 1.2 }}
          style={{ pointerEvents: cur === n ? "auto" : "none" }}
          aria-hidden={cur !== n}
        >
          <div>
            <b className="block pl-[0.34em] font-serif text-[clamp(2.4rem,8vw,5.6rem)] font-semibold leading-none tracking-[0.34em]">PLANNIV</b>
            <small className="mt-3 block pl-[0.6em] text-[clamp(0.6rem,1.3vw,0.82rem)] tracking-[0.6em] text-gold">INTERIOR</small>
            <span className="mx-auto mb-4 mt-6 block h-px w-[60px] bg-gold" />
            <p className="mb-7 font-serif text-[clamp(1.1rem,2.2vw,1.7rem)] italic text-ivory/80">Spaces with purpose.</p>
            <div className="flex flex-wrap justify-center gap-3.5">
              <button className="btn" onClick={replay} tabIndex={cur === n ? 0 : -1}>Replay tour</button>
              <EnquiryButton>Start Your Project</EnquiryButton>
            </div>
          </div>
        </motion.div>

        {/* Sound options */}
        <div className="absolute inset-x-3 top-3 z-[5] flex flex-wrap gap-1.5 sm:left-auto sm:right-[clamp(12px,2vw,22px)] sm:top-[clamp(12px,2vw,22px)] sm:justify-end sm:gap-2">
          <button
            className={pill}
            aria-pressed={musicOn}
            onClick={() => {
              unlock();
              setMusicOn((v) => !v);
            }}
          >
            ♪ Music: {musicOn ? "On" : "Off"}
          </button>
          <button
            className={pill}
            onClick={() => {
              unlock();
              setStyle((s) => ((s + 1) % 3) as SoundStyle);
              setMusicOn(true);
            }}
          >
            Sound: {SOUND_NAMES[style]}
          </button>
          {canSpeak && (
            <button className={pill} aria-pressed={voiceOn} onClick={() => setVoiceOn((v) => !v)}>
              Voice-over: {voiceOn ? "On" : "Off"}
            </button>
          )}
        </div>

        {/* Controls */}
        <div className="absolute bottom-5 left-4 z-[5] flex gap-2 sm:bottom-[clamp(40px,5.5vw,70px)] sm:left-auto sm:right-[clamp(12px,2.5vw,36px)]">
          <button className={ctl} aria-label="Previous view" onClick={() => go(cur - 1)}><ChevronLeft size={20} /></button>
          <button className={ctl} aria-label={playing ? "Pause tour" : "Play tour"} onClick={togglePlay}>{playing ? <Pause size={18} /> : <Play size={18} />}</button>
          <button className={ctl} aria-label="Next view" onClick={() => go(cur + 1)}><ChevronRight size={20} /></button>
          {canFullscreen && (
            <button className={ctl} aria-label="Full screen" onClick={() => (document.fullscreenElement ? document.exitFullscreen() : stage.current?.requestFullscreen())}>
              <Maximize size={18} />
            </button>
          )}
        </div>

        {/* Progress */}
        <div className="absolute inset-x-[clamp(16px,3vw,44px)] bottom-[70px] z-[5] flex gap-1.5 sm:bottom-[clamp(14px,2vw,24px)]">
          {tourStops.map((s, j) => (
            <button key={j} aria-label={`View ${j + 1}: ${s.room}, ${s.view}`} onClick={() => go(j)} className="relative h-[18px] flex-1">
              <span className="absolute inset-x-0 top-2 h-0.5 bg-ivory/30" />
              <motion.span
                key={j === cur ? `${cur}-${playing}-${dur}` : j}
                className="absolute left-0 top-2 h-0.5 bg-gold"
                initial={{ width: j < cur || cur === n || (j === cur && !playing) ? "100%" : "0%" }}
                animate={{ width: j <= cur || cur === n ? "100%" : "0%" }}
                transition={{ duration: j === cur && playing ? dur / 1000 : 0, ease: "linear" }}
              />
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Jump to a room">
        {rooms.map((r, ri) => (
          <button
            key={r}
            aria-pressed={room === ri}
            onClick={() => go(tourStops.findIndex((s) => s.room === r))}
            className="border border-ivory/30 px-4 py-2.5 text-xs uppercase tracking-[0.14em] transition hover:border-gold aria-pressed:border-gold aria-pressed:bg-gold aria-pressed:text-char"
          >
            {r}
          </button>
        ))}
      </div>
      <p className="mt-5 max-w-xl text-sm text-ivory/55">
        This walkthrough showcases a complete residential interior tour across entrance, living, dining, modular kitchen, master &amp; kids bedrooms, and modern bathrooms. Music is generated in your browser and the voice-over uses your device’s voice.{" "}
        <Link href="/" className="underline decoration-gold underline-offset-4">Back to home</Link>
      </p>
    </div>
  );
}
