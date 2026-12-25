"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useMemo, useRef, useState } from "react";
import { categories, renders, renderSrc, type Category } from "@/lib/renders";

export function Gallery() {
  const [filter, setFilter] = useState<"all" | Category>("all");
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const items = useMemo(() => renders.filter((r) => filter === "all" || r.cat === filter), [filter]);
  const current = items[index] ?? items[0];
  const step = (d: number) => setIndex((i) => (i + d + items.length) % items.length);

  return (
    <>
      <div className="mb-10 flex flex-wrap items-end justify-between gap-8">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter designs">
          {categories.map((c) => (
            <button
              key={c.key}
              aria-pressed={filter === c.key}
              onClick={() => setFilter(c.key)}
              className="border border-ink/25 px-4 py-2.5 text-xs uppercase tracking-[0.14em] transition hover:border-gold aria-pressed:border-char aria-pressed:bg-char aria-pressed:text-ivory"
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {items.map((r, i) => (
          <figure key={r.id} className="mb-4 break-inside-avoid">
            <button
              type="button"
              aria-label={`Enlarge: ${r.title}`}
              className="group block w-full overflow-hidden bg-beige"
              onClick={() => {
                setIndex(i);
                dialog.current?.showModal();
              }}
            >
              <Image src={renderSrc(r.id)} alt={r.alt} width={r.w} height={r.h} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="h-auto w-full transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]" />
            </button>
            <figcaption className="mt-2 text-sm text-grey">{r.title}</figcaption>
          </figure>
        ))}
      </div>
      <p className="mt-8 max-w-xl text-sm text-grey">
        These are 3D design visualisations. Select any image to enlarge it. Final finishes may vary slightly with material batches and site conditions.
      </p>

      <dialog
        ref={dialog}
        aria-label="Enlarged 3D design"
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
        className="m-auto max-h-[94svh] max-w-[96vw] overflow-hidden bg-char p-0 text-ivory backdrop:bg-black/90"
      >
        {current && (
          <div className="relative">
            <Image src={renderSrc(current.id)} alt={current.alt} width={current.w} height={current.h} sizes="96vw" className="mx-auto max-h-[82svh] w-auto max-w-[94vw] object-contain" />
            <div className="flex items-center justify-between gap-5 px-5 py-3.5 text-sm">
              <span>{current.title}</span>
              <span className="text-grey">{index + 1} / {items.length}</span>
            </div>
            <button aria-label="Close" className="absolute right-2 top-2 grid size-11 place-items-center bg-char/60" onClick={() => dialog.current?.close()}><X size={22} /></button>
            <button aria-label="Previous" className="absolute left-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center bg-char/60" onClick={() => step(-1)}><ChevronLeft size={26} /></button>
            <button aria-label="Next" className="absolute right-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center bg-char/60" onClick={() => step(1)}><ChevronRight size={26} /></button>
          </div>
        )}
      </dialog>
    </>
  );
}
