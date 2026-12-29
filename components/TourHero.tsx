"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { renderSrc } from "@/lib/renders";
import { HeroBackdrop } from "./HeroBackdrop";

export function TourHero() {
  return (
    <section className="hero-tour">
      <HeroBackdrop
        src={renderSrc("02")}
        alt="3D render of a luxury master suite with a sculpted wall panel and backlit wardrobes"
        scrim="strong"
      />
      <div className="wrap relative z-10 w-full pb-[clamp(48px,7vh,80px)] pt-12 md:pt-16">
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex flex-wrap items-center gap-2 text-[0.7rem] uppercase tracking-[0.16em] text-ivory/80"
        >
          <Link href="/" className="transition hover:text-gold">
            Home
          </Link>
          <span aria-hidden className="text-ivory/45">/</span>
          <span aria-current="page" className="text-ivory">
            3D Interior Design Visualisation
          </span>
        </nav>

        <motion.h1
          className="hero-tour-h1"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.75, ease: [0.2, 0.7, 0.2, 1] }}
        >
          See your space before it is built.
        </motion.h1>

        <motion.p
          className="hero-tour-lead my-6"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.65 }}
        >
          Photorealistic 3D designs let you walk through layouts, materials and lighting first, so every decision is made with confidence.
        </motion.p>

        <motion.div
          className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-3.5"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.65 }}
        >
          <a href="#tour" className="btn btn-solid w-full sm:w-auto">
            Take the virtual tour
          </a>
          <a href="#gallery" className="btn w-full text-ivory sm:w-auto">
            View the 3D designs
          </a>
        </motion.div>
      </div>
    </section>
  );
}
