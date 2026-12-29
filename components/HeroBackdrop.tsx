"use client";

import { motion } from "motion/react";
import Image from "next/image";

export function HeroBackdrop({
  src,
  alt,
  scrim = "default",
}: {
  src: string;
  alt: string;
  scrim?: "default" | "strong";
}) {
  return (
    <motion.div
      className="absolute inset-0 overflow-hidden"
      initial={{ clipPath: "inset(100% 0 0 0)" }}
      animate={{ clipPath: "inset(0% 0 0 0)" }}
      transition={{ duration: 1.2, delay: 0.05, ease: [0.7, 0, 0.2, 1] }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority
        sizes="100vw"
        quality={85}
        className="animate-drift object-cover object-[62%_center]"
      />
      {scrim === "strong" ? (
        <>
          <div className="absolute inset-0 bg-gradient-to-t from-char via-char/45 via-35% to-char/25" />
          <div className="absolute inset-0 bg-gradient-to-r from-char/85 via-char/55 via-48% to-char/15" />
        </>
      ) : (
        <>
          <div className="absolute inset-0 bg-gradient-to-b from-char/45 via-char/5 to-char/85" />
          <div className="absolute inset-0 bg-gradient-to-r from-char/55 to-transparent to-65%" />
        </>
      )}
    </motion.div>
  );
}
