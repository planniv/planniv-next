"use client";

import { X } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import { projects } from "@/lib/content";
import { Reveal } from "./Reveal";

const layout = [
  { col: "md:col-span-7 md:row-span-2", aspect: "aspect-[7/6]" },
  { col: "md:col-span-5 md:mt-20", aspect: "aspect-[4/5]" },
  { col: "md:col-span-5", aspect: "aspect-[4/5]" },
  { col: "md:col-span-5", aspect: "aspect-[4/5]" },
  { col: "md:col-span-4 md:-mt-14", aspect: "aspect-[4/5]" },
  { col: "md:col-span-3 md:mt-12", aspect: "aspect-[3/4]" },
];

export function Projects() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [sel, setSel] = useState(0);
  const p = projects[sel];
  return (
    <>
      <div className="grid gap-x-4 gap-y-8 md:grid-cols-12 md:gap-x-7">
        {projects.map((proj, i) => (
          <Reveal key={proj.title} className={layout[i].col}>
            <button
              type="button"
              onClick={() => {
                setSel(i);
                dialog.current?.showModal();
              }}
              className="group block w-full text-left"
              aria-label={`Open project: ${proj.title}`}
            >
              <span className={`relative block overflow-hidden bg-beige ${layout[i].aspect}`}>
                <Image src={proj.image} alt={proj.title} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105" />
              </span>
              <span className="mt-3 flex justify-between text-[0.95rem]">{proj.title}<span className="text-grey">View</span></span>
            </button>
          </Reveal>
        ))}
      </div>
      <dialog ref={dialog} aria-label="Project details" onClick={(e) => e.target === dialog.current && dialog.current?.close()} className="m-auto max-h-[92svh] w-[min(980px,94vw)] overflow-auto bg-ivory p-0 text-ink backdrop:bg-char/70">
        <div className="relative p-6 sm:p-12">
          <button aria-label="Close" className="absolute right-3 top-3 grid size-11 place-items-center" onClick={() => dialog.current?.close()}><X size={22} /></button>
          <span className="eyebrow">Sample project</span>
          <h2 className="text-[clamp(2rem,5vw,3.6rem)]">{p.title}</h2>
          <div className="relative mt-7 aspect-[16/8] overflow-hidden bg-beige">
            <Image src={p.image} alt={p.title} fill sizes="980px" className="object-cover" />
          </div>
          <dl className="mt-8 grid gap-6 sm:grid-cols-2">
            {[
              ["Overview", p.overview],
              ["Design concept", "Placeholder. A concept summary written with the client will appear here."],
              ["Materials and finishes", "Placeholder. Wood, stone, textiles and lighting used in the project."],
              ["Space planning", "Placeholder. Layout logic, circulation and storage strategy."],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="mb-1.5 text-[0.7rem] uppercase tracking-[0.22em] text-gold">{k}</dt>
                <dd className="text-[0.95rem] text-grey">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </dialog>
    </>
  );
}
