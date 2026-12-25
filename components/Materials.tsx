import Image from "next/image";
import { materials } from "@/lib/content";

export function Materials() {
  return (
    <div
      tabIndex={0}
      aria-label="Materials gallery, scroll horizontally"
      className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-[clamp(20px,5vw,72px)] pb-5 [scrollbar-color:var(--color-gold)_transparent] [scrollbar-width:thin]"
    >
      {materials.map((m) => (
        <figure key={m.title} className="w-[min(340px,72vw)] shrink-0 snap-start">
          <div className="relative aspect-[3/4] overflow-hidden bg-beige">
            <Image
              src={m.image}
              alt={m.title}
              fill
              sizes="340px"
              className="scale-[1.5] object-cover"
              style={{ objectPosition: m.pos, transformOrigin: m.pos }}
            />
          </div>
          <figcaption className="mt-3 text-[0.9rem]">
            {m.title}
            <span className="block text-[0.82rem] text-grey">{m.note}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
