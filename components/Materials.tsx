import Image from "next/image";
import { materials } from "@/lib/content";

export function Materials() {
  return (
    <div>
      <p className="wrap mb-4 text-[0.7rem] uppercase tracking-[0.2em] text-grey lg:hidden">
        Swipe horizontally to explore →
      </p>
      <div
        tabIndex={0}
        aria-label="Materials gallery, scroll horizontally"
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-[clamp(18px,5vw,72px)] pb-5 [scrollbar-color:var(--color-gold)_transparent] [scrollbar-width:thin] sm:gap-5"
      >
        {materials.map((m) => (
          <figure key={m.title} className="w-[min(320px,78vw)] shrink-0 snap-start sm:w-[340px]">
            <div className="relative aspect-[3/4] overflow-hidden bg-beige">
              <Image
                src={m.image}
                alt={m.title}
                fill
                sizes="(min-width:640px) 340px, 78vw"
                className="scale-[1.5] object-cover"
                style={{ objectPosition: m.pos, transformOrigin: m.pos }}
              />
            </div>
            <figcaption className="mt-3.5 border-t border-ink/10 pt-2.5 text-[0.95rem]">
              <span className="font-serif text-[1.35rem] leading-tight text-ink">{m.title}</span>
              <span className="mt-1 block text-[0.84rem] leading-relaxed text-grey">{m.note}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
