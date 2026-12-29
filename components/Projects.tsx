"use client";

import { X } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import { getWhatsAppHref, projects } from "@/lib/content";
import { EnquiryButton } from "./EnquiryProvider";
import { WhatsAppIcon } from "./Header";
import { Reveal } from "./Reveal";

const layout = [
  { col: "md:col-span-7 md:row-span-2", aspect: "aspect-[4/3] md:aspect-[7/6]" },
  { col: "md:col-span-5 md:mt-20", aspect: "aspect-[4/5]" },
  { col: "md:col-span-5", aspect: "aspect-[4/3] md:aspect-[4/5]" },
  { col: "md:col-span-5", aspect: "aspect-[4/3] md:aspect-[4/5]" },
  { col: "md:col-span-4 md:-mt-14", aspect: "aspect-[4/3] md:aspect-[4/5]" },
  { col: "md:col-span-3 md:mt-12", aspect: "aspect-[4/3] md:aspect-[3/4]" },
];

export function Projects() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [sel, setSel] = useState(0);
  const p = projects[sel];

  const whatsappHref = getWhatsAppHref(
    `Hello PLANNIV Interior, I liked the "${p.title}" (${p.categoryLabel}) design concept and would like to discuss a similar interior.`,
  );

  return (
    <>
      <div className="grid gap-x-4 gap-y-9 sm:grid-cols-2 md:grid-cols-12 md:gap-x-7">
        {projects.map((proj, i) => (
          <Reveal key={proj.title} className={layout[i].col}>
            <button
              type="button"
              onClick={() => {
                setSel(i);
                dialog.current?.showModal();
              }}
              className="group block w-full cursor-pointer text-left"
              aria-label={`Open project concept: ${proj.title}`}
            >
              <span className={`relative block overflow-hidden bg-beige ${layout[i].aspect}`}>
                <Image
                  src={proj.image}
                  alt={proj.title}
                  fill
                  sizes="(min-width:768px) 50vw, (min-width:640px) 48vw, 94vw"
                  className="object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-105"
                />
              </span>
              <span className="mt-3 flex items-baseline justify-between gap-3 border-b border-ink/10 pb-2.5">
                <span>
                  <span className="block font-serif text-[1.35rem] leading-tight text-ink transition-colors group-hover:text-gold">
                    {proj.title}
                  </span>
                  <span className="mt-0.5 block text-[0.68rem] uppercase tracking-[0.18em] text-grey">
                    {proj.categoryLabel}
                  </span>
                </span>
                <span className="shrink-0 text-xs uppercase tracking-[0.14em] text-gold">
                  Details
                </span>
              </span>
            </button>
          </Reveal>
        ))}
      </div>

      <dialog
        ref={dialog}
        aria-label="Project concept details"
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        className="m-auto max-h-[92dvh] w-[min(980px,95vw)] overflow-y-auto overscroll-contain bg-ivory p-0 text-ink backdrop:bg-char/75"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-ink/10 bg-ivory/95 px-5 py-3.5 backdrop-blur sm:px-10">
          <span className="text-[0.68rem] uppercase tracking-[0.22em] text-gold">
            {p.categoryLabel}
          </span>
          <button
            type="button"
            aria-label="Close project details"
            className="grid size-10 cursor-pointer place-items-center rounded-full text-ink transition hover:bg-beige"
            onClick={() => dialog.current?.close()}
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-5 sm:p-10">
          <h2 className="text-[clamp(1.9rem,4.6vw,3.4rem)] leading-tight">{p.title}</h2>
          <div className="relative mt-5 aspect-[16/10] overflow-hidden bg-beige sm:mt-7 sm:aspect-[16/8]">
            <Image src={p.image} alt={p.title} fill sizes="(min-width:1024px) 900px, 94vw" className="object-cover" />
          </div>

          <dl className="mt-7 grid gap-6 sm:grid-cols-2">
            {[
              ["Overview", p.overview],
              ["Design concept", p.concept],
              ["Materials & finishes", p.materials],
              ["Space planning", p.planning],
            ].map(([k, v]) => (
              <div key={k} className="border-t border-ink/10 pt-4">
                <dt className="mb-1.5 text-[0.7rem] uppercase tracking-[0.22em] text-gold">{k}</dt>
                <dd className="text-[0.94rem] leading-relaxed text-grey">{v}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-6 text-xs text-grey">
            Shown using a 3D design visualisation. Actual material samples and site dimensions are finalised before execution.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <EnquiryButton
              className="btn btn-solid w-full sm:w-auto"
              preset={{
                heading: `Plan a Similar Space`,
                message: `Hello PLANNIV Interior, I liked the "${p.title}" concept and would like to discuss something similar.`,
              }}
            >
              Enquire About This Look
            </EnquiryButton>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-wa w-full sm:w-auto"
            >
              <WhatsAppIcon className="size-[16px] text-[#1f8f4b]" />
              Ask on WhatsApp
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
