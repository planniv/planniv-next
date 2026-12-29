import type { Metadata } from "next";
import Image from "next/image";
import { EnquiryButton } from "@/components/EnquiryProvider";
import { Gallery } from "@/components/Gallery";
import { WhatsAppIcon } from "@/components/Header";
import { Reveal } from "@/components/Reveal";
import { Timeline } from "@/components/Timeline";
import { TourHero } from "@/components/TourHero";
import { VirtualTour } from "@/components/VirtualTour";
import { benefits, faq, getWhatsAppHref, TOUR_PATH, workflow } from "@/lib/content";
import { renderSrc } from "@/lib/renders";

export const metadata: Metadata = {
  title: "3D Interior Design Visualisation & Virtual Home Tour",
  description:
    "See your interior before it is built. Planniv Interior uses 3D design visualisation to preview layouts, materials and lighting for homes, kitchens and commercial spaces.",
  alternates: { canonical: TOUR_PATH },
  openGraph: {
    title: "3D Interior Design Visualisation | Planniv Interior",
    description: "Preview layouts, materials and lighting in photorealistic 3D before execution begins.",
    url: TOUR_PATH,
    images: [{ url: renderSrc("02") }],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "3D Interior Design Visualisation",
      serviceType: "3D interior design visualisation",
      provider: { "@type": "Organization", name: "Planniv Interior" },
      description: "Photorealistic 3D renders of layouts, materials and lighting presented before interior execution begins.",
    },
    {
      "@type": "FAQPage",
      mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

export default function VisualisationPage() {
  const whatsappHref = getWhatsAppHref(
    "Hello PLANNIV Interior, I would like to enquire about 3D interior design visualisation for my space.",
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <TourHero />

      <section id="tour" className="bg-char pb-[clamp(64px,9vw,120px)] pt-12 text-ivory md:pt-16">
        <div className="wrap">
          <Reveal>
            <span className="eyebrow">Virtual home tour</span>
            <h2 className="h2">Walk through the home.</h2>
            <p className="mt-4 max-w-[560px] text-ivory/75">
              A guided walkthrough from the front door to the kitchen. Let it play, pause on any view, or jump directly to a room.
            </p>
          </Reveal>
          <VirtualTour />
        </div>
      </section>

      <section className="sec">
        <div className="wrap grid items-center gap-10 md:grid-cols-2 md:gap-[clamp(40px,7vw,100px)]">
          <Reveal>
            <span className="eyebrow">What is 3D visualisation</span>
            <h2 className="h2">A realistic preview of your interior.</h2>
            <p className="mt-5 max-w-[520px] text-grey">3D interior design visualisation turns drawings into images that look like the finished room. We model the layout to scale, apply the actual materials and finishes, and set the lighting, so you can judge the space the way you will live in it.</p>
            <p className="mt-5 max-w-[520px] text-grey">It is the bridge between an idea and execution: clear enough for anyone to understand, precise enough to build from.</p>
          </Reveal>
          <Reveal>
            <Image src={renderSrc("06")} alt="3D render of a bedroom with a fluted headboard wall and oak panelling" width={1268} height={1241} sizes="(min-width:768px) 45vw, 100vw" className="aspect-square w-full object-cover" />
          </Reveal>
        </div>
      </section>

      <section id="benefits" className="sec bg-beige">
        <div className="wrap">
          <Reveal>
            <span className="eyebrow">How it helps you</span>
            <h2 className="h2">Clarity before commitment.</h2>
          </Reveal>
          <div className="mt-14 grid gap-x-[clamp(30px,6vw,90px)] md:grid-cols-2">
            {benefits.map((b, i) => (
              <Reveal key={b.title} className="grid grid-cols-[48px_1fr] border-t border-ink/20 pb-10 pt-7">
                <span className="pt-2 text-xs tracking-[0.2em] text-gold">{i + 1}</span>
                <div>
                  <h3 className="mb-2.5 text-[1.9rem]">{b.title}</h3>
                  <p className="max-w-[440px] text-[0.97rem] text-grey">{b.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec bg-char text-ivory">
        <div className="wrap">
          <Reveal>
            <span className="eyebrow">Our 3D workflow</span>
            <h2 className="h2 mb-20">From plan to approved render.</h2>
          </Reveal>
          <Timeline steps={workflow} />
        </div>
      </section>

      <section id="gallery" className="sec">
        <div className="wrap">
          <Reveal className="mb-10">
            <span className="eyebrow">3D design gallery</span>
            <h2 className="h2">Explore the designs.</h2>
          </Reveal>
          <Gallery />
        </div>
      </section>

      <section className="sec bg-beige">
        <div className="wrap">
          <Reveal><h2 className="h2 mb-12">Questions about 3D design.</h2></Reveal>
          <div className="max-w-[820px]">
            {faq.map((f) => (
              <details key={f.q} className="group border-t border-ink/15 py-5 last:border-b">
                <summary className="flex cursor-pointer justify-between gap-5 font-serif text-[1.55rem] leading-tight">
                  {f.q}
                  <span className="text-gold transition-transform duration-300 group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 max-w-[640px] text-grey">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="sec bg-char bg-[radial-gradient(ellipse_at_80%_100%,rgba(180,154,112,.28),transparent_55%)] text-center text-ivory">
        <div className="wrap">
          <Reveal>
            <h2 className="mb-6 text-[clamp(2.5rem,6vw,5rem)]">Let’s visualise your space.</h2>
            <p className="mx-auto mb-9 max-w-[520px] text-ivory/70">Share your plan or your idea. We’ll show you how it can look before a single change is made.</p>
            <div className="flex flex-col items-stretch justify-center gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-wa-dark w-full sm:w-auto"
              >
                <WhatsAppIcon className="size-[16px] text-[#4cc37a]" />
                Chat on WhatsApp
              </a>
              <EnquiryButton className="btn btn-solid w-full sm:w-auto">Start Your Project</EnquiryButton>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
