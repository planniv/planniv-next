"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import { services } from "@/lib/content";
import { EnquiryButton } from "./EnquiryProvider";

export function Services() {
  const [active, setActive] = useState(0);
  return (
    <div className="mt-16 grid gap-10 md:grid-cols-2 md:gap-[clamp(30px,6vw,90px)]">
      <ul className="border-t border-ink/15">
        {services.map((s, i) => {
          const on = i === active;
          return (
            <li key={s.n} className="border-b border-ink/15">
              <button
                type="button"
                aria-expanded={on}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                className={`grid w-full grid-cols-[50px_1fr] items-baseline py-6 text-left transition-all duration-500 ${on ? "text-gold md:pl-4" : "hover:text-gold md:hover:pl-4"}`}
              >
                <span className="text-xs tracking-[0.2em] text-gold">{s.n}</span>
                <span>
                  <h3 className="text-[clamp(1.7rem,3vw,2.5rem)]">{s.title}</h3>
                  <span className={`block overflow-hidden text-[0.95rem] text-grey transition-all duration-500 ${on ? "mt-3 max-h-[420px]" : "max-h-0 md:max-h-0"}`}>
                    {s.text}
                    <span className="relative mt-4 block aspect-[16/10] overflow-hidden md:hidden">
                      <Image src={s.image} alt={s.title} fill sizes="100vw" className="object-cover" />
                    </span>
                    <EnquiryButton className="link-u mt-4 inline-block text-ink">Explore service</EnquiryButton>
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <div className="sticky top-24 hidden aspect-[4/5] self-start overflow-hidden bg-beige md:block" aria-hidden>
        <AnimatePresence>
          <motion.div key={active} className="absolute inset-0" initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 1 }} transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}>
            <Image src={services[active].image} alt="" fill sizes="(min-width:768px) 45vw, 0px" className="object-cover" />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
