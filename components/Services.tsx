"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import { services } from "@/lib/content";
import { EnquiryButton } from "./EnquiryProvider";

export function Services() {
  const [active, setActive] = useState(0);

  return (
    <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-2 md:gap-[clamp(30px,6vw,90px)]">
      <ul className="border-t border-ink/15">
        {services.map((s, i) => {
          const on = i === active;
          const panelId = `service-panel-${s.n}`;

          return (
            <li key={s.n} className="border-b border-ink/15">
              <button
                type="button"
                aria-expanded={on}
                aria-controls={panelId}
                onMouseEnter={() => setActive(i)}
                onClick={() => setActive(i)}
                className={`grid w-full cursor-pointer grid-cols-[44px_1fr_auto] items-baseline gap-2 py-5 text-left transition-all duration-300 sm:grid-cols-[50px_1fr_auto] sm:py-6 ${
                  on ? "text-gold md:pl-3" : "hover:text-gold md:hover:pl-3"
                }`}
              >
                <span className="text-xs tracking-[0.2em] text-gold">{s.n}</span>
                <span>
                  <h3 className="text-[clamp(1.55rem,3vw,2.4rem)] leading-tight text-inherit">
                    {s.title}
                  </h3>
                  <span className="mt-1 block text-xs text-grey sm:text-[0.88rem]">
                    {s.summary}
                  </span>
                </span>
                <span
                  aria-hidden
                  className={`pl-2 font-serif text-2xl leading-none text-gold transition-transform duration-300 ${
                    on ? "rotate-45" : ""
                  }`}
                >
                  +
                </span>
              </button>

              <AnimatePresence initial={false}>
                {on && (
                  <motion.div
                    id={panelId}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="pb-6 pl-[44px] pr-2 sm:pl-[50px] md:pl-[62px]">
                      <p className="max-w-[520px] text-[0.94rem] leading-relaxed text-grey">
                        {s.text}
                      </p>

                      <ul className="mt-4 space-y-2 border-l border-gold/50 pl-4">
                        {s.deliverables.map((item) => (
                          <li key={item} className="text-[0.86rem] leading-snug text-ink/85">
                            {item}
                          </li>
                        ))}
                      </ul>

                      <div className="relative mt-5 aspect-[4/3] overflow-hidden bg-ivory md:hidden">
                        <Image
                          src={s.image}
                          alt={s.title}
                          fill
                          sizes="92vw"
                          className="object-cover"
                        />
                      </div>
                      <p className="mt-2 text-[0.72rem] text-grey md:hidden">
                        Illustrative interior reference — replace with completed project photography.
                      </p>

                      <div className="mt-5">
                        <EnquiryButton
                          className="link-u inline-block text-ink"
                          preset={{
                            heading: `Enquire About ${s.title}`,
                            type: s.enquiryType,
                            message: `Hello PLANNIV Interior, I would like to discuss ${s.title} for my space.`,
                          }}
                        >
                          Enquire About {s.title}
                        </EnquiryButton>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>

      <div className="sticky top-[98px] hidden self-start md:block" aria-hidden>
        <div className="relative aspect-square overflow-hidden bg-ivory">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55, ease: [0.2, 0.7, 0.2, 1] }}
            >
              <Image
                src={services[active].image}
                alt=""
                fill
                sizes="(min-width:768px) 45vw, 0px"
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>
        </div>
        <p className="mt-3 text-xs text-grey">
          Illustrative interior reference — replace with completed project photography.
        </p>
      </div>
    </div>
  );
}
