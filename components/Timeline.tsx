"use client";

import { motion } from "motion/react";

export function Timeline({ steps }: { steps: { n: string; title: string; text: string }[] }) {
  return (
    <motion.ol className="relative grid gap-9 pl-9 lg:grid-cols-5 lg:gap-8 lg:pl-0" initial="hide" whileInView="show" viewport={{ once: true, margin: "0px 0px -15% 0px" }}>
      <span className="absolute bottom-0 left-[7px] top-0 w-px bg-ivory/20 lg:inset-x-0 lg:bottom-auto lg:left-0 lg:top-[7px] lg:h-px lg:w-auto" aria-hidden />
      <motion.span
        aria-hidden
        className="absolute bottom-0 left-[7px] top-0 w-px origin-top bg-gold lg:inset-x-0 lg:bottom-auto lg:left-0 lg:top-[7px] lg:h-px lg:w-auto lg:origin-left"
        variants={{ hide: { scale: 0 }, show: { scale: 1 } }}
        transition={{ duration: 2.4, ease: [0.5, 0, 0.2, 1] }}
        style={{ scale: 0 }}
      />
      {steps.map((s, i) => (
        <motion.li
          key={s.n}
          className="relative lg:pt-11"
          variants={{ hide: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
          transition={{ duration: 0.8, delay: 0.3 + i * 0.25 }}
        >
          <span className="absolute -left-9 top-1.5 size-[15px] rounded-full border border-gold bg-gold lg:left-0 lg:top-0" aria-hidden />
          <span className="text-xs tracking-[0.2em] text-gold">{s.n}</span>
          <h3 className="mb-2.5 mt-1.5 text-[1.9rem]">{s.title}</h3>
          <p className="text-[0.92rem] text-ivory/65">{s.text}</p>
        </motion.li>
      ))}
    </motion.ol>
  );
}
