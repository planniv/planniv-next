"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { renderSrc } from "@/lib/renders";
import { HeroBackdrop } from "./HeroBackdrop";

export function TourHero() {
  return (
    <section className="relative flex min-h-[88svh] items-end bg-char text-ivory">
      <HeroBackdrop src={renderSrc("02")} alt="3D render of a luxury master suite with a sculpted wall panel and backlit wardrobes" />
      <div className="wrap relative w-full pb-[clamp(50px,8vh,90px)] pt-32">
        <nav aria-label="Breadcrumb" className="mb-5 text-xs uppercase tracking-[0.14em] text-ivory/70">
          <Link href="/" className="hover:text-gold">Home</Link> / 3D Interior Design Visualisation
        </nav>
        <motion.h1 className="max-w-[14ch] text-[clamp(2.8rem,8vw,7rem)]" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 1.2, ease: [0.2, 0.7, 0.2, 1] }}>
          See your space before it is built.
        </motion.h1>
        <motion.p className="my-6 max-w-[520px] text-ivory/85" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5, duration: 1 }}>
          Photorealistic 3D designs let you walk through layouts, materials and lighting first, so every decision is made with confidence.
        </motion.p>
        <motion.div className="flex flex-wrap gap-3.5" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.7, duration: 1 }}>
          <a href="#tour" className="btn btn-solid">Take the virtual tour</a>
          <a href="#gallery" className="btn">View the 3D designs</a>
        </motion.div>
      </div>
    </section>
  );
}
