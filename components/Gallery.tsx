"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useMemo, useRef, useState } from "react";
import { categories, renders, renderSrc, type Category } from "@/lib/renders";

export function Gallery() {
  const [filter, setFilter] = useState<"all" | Category>("all");
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);

  const items = useMemo(
    () => renders.filter((r) => filter === "all" || r.cat === filter),
    [filter],
  );
  const current = items[index] ?? items[0];
  const step = (d: number) => setIndex((i) => (i + d + items.length) % items.length);

  return (
    <>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 sm:mb-10">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter designs">
          {categories.map((c) => {
            const count = c.key === "all" ? renders.length : renders.filter((r) => r.cat === c.key).length;
            return (
              <button
                key={c.key}
                type="button"
                aria-pressed={filter === c.key}
                onClick={() => {
                  setFilter(c.key);
                  setIndex(0);
                }}
                className="min-h-[42px] cursor-pointer border border-ink/25 px-3.5 py-2 text-[0.72rem] uppercase tracking-[0.14em] transition hover:border-gold aria-pressed:border-char aria-pressed:bg-char aria-pressed:text-ivory sm:px-4"
              >
                {c.label}
                <span className="ml-2 opacity-60">{count}</span>
              </button>
            );
          })}
        </div>
        <p className="text-xs uppercase tracking-[0.16em] text-grey">
          Showing {items.length} design{items.length === 1 ? "" : "s"}
        </p>
      </div>

      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {items.map((r, i) => (
          <figure key={r.id} className="mb-5 break-inside-avoid">
            <button
              type="button"
              aria-label={`Enlarge: ${r.title}`}
              className="group block w-full cursor-pointer overflow-hidden bg-beige"
              onClick={() => {
                setIndex(i);
                dialog.current?.showModal();
              }}
            >
              <Image
                src={renderSrc(r.id)}
                alt={r.alt}
                width={r.w}
                height={r.h}
                sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 94vw"
                className="h-auto w-full transition-transform duration-[1100ms] ease-out group-hover:scale-[1.04]"
              />
            </button>
            <figcaption className="mt-2 flex items-baseline justify-between gap-2 text-sm text-grey">
              <span>{r.title}</span>
              <span className="shrink-0 text-[0.68rem] uppercase tracking-[0.14em] text-gold">Tap to view</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="mt-8 max-w-xl text-sm text-grey">
        These are 3D design visualisations. Select any image to enlarge it (or swipe left/right on mobile). Final finishes may vary slightly with material batches and site conditions.
      </p>

      <dialog
        ref={dialog}
        aria-label="Enlarged 3D design"
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const d = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(d) > 45) step(d < 0 ? 1 : -1);
          touchX.current = null;
        }}
        className="m-auto max-h-[94dvh] max-w-[96vw] overflow-hidden bg-char p-0 text-ivory backdrop:bg-black/90"
      >
        {current && (
          <div className="relative">
            <Image
              src={renderSrc(current.id)}
              alt={current.alt}
              width={current.w}
              height={current.h}
              sizes="96vw"
              className="mx-auto max-h-[80dvh] w-auto max-w-[94vw] object-contain"
            />
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 text-sm">
              <span className="truncate">{current.title}</span>
              <span className="shrink-0 text-ivory/60">{index + 1} / {items.length}</span>
            </div>
            <button
              type="button"
              aria-label="Close"
              className="absolute right-2 top-2 grid size-11 cursor-pointer place-items-center bg-char/75 text-ivory transition hover:bg-gold hover:text-char"
              onClick={() => dialog.current?.close()}
            >
              <X size={20} />
            </button>
            <button
              type="button"
              aria-label="Previous"
              className="absolute left-2 top-1/2 grid size-11 -translate-y-1/2 cursor-pointer place-items-center bg-char/75 text-ivory transition hover:bg-gold hover:text-char"
              onClick={() => step(-1)}
            >
              <ChevronLeft size={24} />
            </button>
            <button
              type="button"
              aria-label="Next"
              className="absolute right-2 top-1/2 grid size-11 -translate-y-1/2 cursor-pointer place-items-center bg-char/75 text-ivory transition hover:bg-gold hover:text-char"
              onClick={() => step(1)}
            >
              <ChevronRight size={24} />
            </button>
          </div>
        )}
      </dialog>
    </>
  );
}
