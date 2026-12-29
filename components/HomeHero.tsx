"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { HERO_IMAGE } from "@/lib/content";
import { EnquiryButton } from "./EnquiryProvider";
import { HeroBackdrop } from "./HeroBackdrop";

const lines = [
  [{ w: "Spaces" }, { w: "that" }],
  [{ w: "speak" }, { w: "your", it: true }, { w: "style.", it: true }],
];

export function HomeHero() {
  let i = 0;
  return (
    <section className="relative flex min-h-[100svh] items-end bg-char text-ivory">
      <HeroBackdrop
        src={HERO_IMAGE}
        alt="Warm, softly lit modern living room with timber slat walls, a stone feature wall and a curved sectional sofa"
      />
      <div className="wrap relative w-full pb-[clamp(56px,8vh,96px)] pt-[112px]">
        <motion.span
          className="mb-4 block text-[0.68rem] uppercase tracking-[0.28em] text-gold"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          Residential · Commercial · Modular Kitchens · 3D Visualisation
        </motion.span>
        <h1
          className="max-w-[11ch] text-[clamp(2.65rem,9vw,8.4rem)] leading-[0.96] tracking-tight [text-shadow:0_2px_30px_rgba(0,0,0,.25)]"
          aria-label="Spaces that speak your style."
        >
          {lines.map((line, li) => (
            <span key={li} className="block" aria-hidden>
              {line.map((word) => {
                const d = 0.25 + i++ * 0.08;
                return (
                  <span key={word.w} className="mr-[0.25em] inline-block overflow-hidden align-top">
                    <motion.span
                      className={`inline-block ${word.it ? "italic text-gold" : ""}`}
                      initial={{ y: "105%" }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.85, delay: d, ease: [0.2, 0.7, 0.2, 1] }}
                    >
                      {word.w}
                    </motion.span>
                  </span>
                );
              })}
            </span>
          ))}
        </h1>
        <motion.p
          className="my-6 max-w-[540px] text-[clamp(0.98rem,1.5vw,1.18rem)] leading-relaxed text-ivory/90"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.7 }}
        >
          Thoughtfully planned interiors, bespoke furniture and realistic 3D previews — designed around how you live, work and experience every room.
        </motion.p>
        <motion.div
          className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-3.5"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 0.7 }}
        >
          <Link href="/#projects" className="btn btn-solid w-full sm:w-auto">
            Explore Our Work
          </Link>
          <EnquiryButton className="btn w-full sm:w-auto">
            Start Your Project
          </EnquiryButton>
        </motion.div>
      </div>
      <motion.span
        className="absolute bottom-[clamp(60px,9vh,100px)] right-[clamp(20px,5vw,72px)] hidden text-[0.62rem] tracking-[0.4em] text-gold [writing-mode:vertical-rl] sm:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.0, duration: 0.8 }}
      >
        PLANNIV INTERIOR STUDIO
      </motion.span>
      <div className="absolute bottom-4 left-1/2 hidden h-10 w-px overflow-hidden bg-ivory/30 sm:block" aria-hidden>
        <span className="animate-cue absolute inset-0 bg-gold" />
      </div>
    </section>
  );
}
