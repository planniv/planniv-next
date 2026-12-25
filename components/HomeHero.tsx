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
    <section className="relative flex h-svh min-h-[600px] items-end bg-char text-ivory">
      <HeroBackdrop src={HERO_IMAGE} alt="Warm, softly lit modern living room with timber slat walls, a stone feature wall and a curved sectional sofa" />
      <div className="wrap relative w-full pb-[clamp(60px,9vh,100px)] pt-32">
        <h1 className="max-w-[11ch] text-[clamp(3.4rem,9vw,8.4rem)] leading-[0.96] tracking-tight [text-shadow:0_2px_30px_rgba(0,0,0,.25)]" aria-label="Spaces that speak your style.">
          {lines.map((line, li) => (
            <span key={li} className="block" aria-hidden>
              {line.map((word) => {
                const d = 1.3 + i++ * 0.1;
                return (
                  <span key={word.w} className="mr-[0.25em] inline-block overflow-hidden align-top">
                    <motion.span
                      className={`inline-block ${word.it ? "italic text-gold" : ""}`}
                      initial={{ y: "105%" }}
                      animate={{ y: 0 }}
                      transition={{ duration: 1.1, delay: d, ease: [0.2, 0.7, 0.2, 1] }}
                    >
                      {word.w}
                    </motion.span>
                  </span>
                );
              })}
            </span>
          ))}
        </h1>
        <motion.p className="my-7 max-w-[500px] text-[clamp(1.02rem,1.5vw,1.2rem)] text-ivory/90" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.1, duration: 1 }}>
          Thoughtfully designed interiors. Beautifully crafted experiences. Discover a new perspective on the spaces you live and work in.
        </motion.p>
        <motion.div className="flex flex-wrap gap-3.5" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.3, duration: 1 }}>
          <Link href="/#projects" className="btn btn-solid">Explore Our Work</Link>
          <EnquiryButton className="btn">Start Your Project</EnquiryButton>
        </motion.div>
      </div>
      <motion.span className="absolute bottom-[clamp(60px,9vh,100px)] right-[clamp(20px,5vw,72px)] hidden text-[0.62rem] tracking-[0.4em] text-gold [writing-mode:vertical-rl] sm:block" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.5, duration: 1 }}>
        PLANNIV INTERIOR STUDIO
      </motion.span>
      <div className="absolute bottom-5 left-1/2 h-12 w-px overflow-hidden bg-ivory/30" aria-hidden>
        <span className="animate-cue absolute inset-0 bg-gold" />
      </div>
    </section>
  );
}
