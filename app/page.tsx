import Link from "next/link";
import Image from "next/image";
import { EnquiryButton } from "@/components/EnquiryProvider";
import { HomeHero } from "@/components/HomeHero";
import { Materials } from "@/components/Materials";
import { Projects } from "@/components/Projects";
import { Mask, Reveal } from "@/components/Reveal";
import { Services } from "@/components/Services";
import { Timeline } from "@/components/Timeline";
import { steps, TOUR_PATH, why } from "@/lib/content";
import { renderSrc } from "@/lib/renders";

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Planniv Interior",
  description: "Contemporary interior design studio for residential and commercial spaces.",
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      <HomeHero />

      <section id="about" className="sec">
        <div className="wrap grid items-center gap-10 md:grid-cols-[5fr_6fr] md:gap-[clamp(40px,7vw,110px)]">
          <div className="relative">
            <Mask className="relative aspect-[4/5] overflow-hidden bg-beige">
              <Image src={renderSrc("06")} alt="Bedroom with a fluted timber headboard wall and soft cove lighting" fill sizes="(min-width:768px) 40vw, 100vw" className="object-cover" />
            </Mask>
            <Mask className="absolute -bottom-[8%] right-[-4%] aspect-square w-[42%] overflow-hidden border-[10px] border-ivory bg-beige md:right-[-14%]">
              <Image src={renderSrc("05")} alt="Book-matched marble wall with panelled detailing" fill sizes="20vw" className="object-cover" />
            </Mask>
          </div>
          <Reveal>
            <span className="eyebrow">The Planniv philosophy</span>
            <h2 className="h2 mb-8">Good design is not just seen.<br />It is experienced.</h2>
            <p className="mb-5 max-w-[520px] text-grey">
              At Planniv, we believe every space has a story waiting to take shape. Our approach combines thoughtful planning, creative design and meticulous execution to create interiors that feel personal, functional and timeless.
            </p>
            <p className="mb-8 max-w-[520px] text-grey">
              From the first concept to the final detail, we bring every element together with one purpose: creating spaces that feel naturally yours.
            </p>
            <Link href="/#why" className="link-u">Discover Planniv</Link>
          </Reveal>
        </div>
      </section>

      <section id="services" className="sec bg-beige">
        <div className="wrap">
          <Reveal>
            <span className="eyebrow">What we do</span>
            <h2 className="h2">Every space.<br />A thoughtful approach.</h2>
          </Reveal>
          <Services />
        </div>
      </section>

      <section id="projects" className="sec">
        <div className="wrap">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-8">
            <Reveal>
              <span className="eyebrow">Our selected work</span>
              <h2 className="h2">Designed with intention.<br />Created to be lived in.</h2>
            </Reveal>
            <Link href={TOUR_PATH} className="link-u">View All Projects</Link>
          </div>
          <Projects />
          <p className="mt-10 text-sm text-grey">Sample entries shown with 3D design visualisations. Replace with verified project details and photography.</p>
        </div>
      </section>

      <section className="sec bg-char text-ivory">
        <div className="wrap">
          <Reveal>
            <span className="eyebrow">From idea to reality</span>
            <h2 className="h2 mb-20">Thoughtfully planned.<br />Precisely executed.</h2>
          </Reveal>
          <Timeline steps={steps} />
        </div>
      </section>

      <section className="sec">
        <div className="wrap mb-12">
          <Reveal><h2 className="h2 max-w-[14ch]">Character lives in the details.</h2></Reveal>
        </div>
        <Materials />
      </section>

      <section id="why" className="sec bg-beige">
        <div className="wrap grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-[clamp(40px,7vw,110px)]">
          <Reveal>
            <span className="eyebrow">Why Planniv</span>
            <h2 className="h2">Design decisions with purpose.</h2>
          </Reveal>
          <Reveal>
            <ul className="grid gap-x-10 sm:grid-cols-2">
              {why.map((w) => (
                <li key={w} className="border-t border-ink/15 py-6 font-serif text-2xl leading-tight">{w}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="sec bg-beige pt-0">
        <div className="wrap flex flex-wrap items-end justify-between gap-10">
          <Reveal className="max-w-[640px]">
            <span className="eyebrow">3D design visualisation</span>
            <h2 className="h2 mb-6">See it in 3D before it is built.</h2>
            <p className="text-grey">Photorealistic renders let you review layouts, materials and lighting before execution begins, so every decision is made with confidence.</p>
          </Reveal>
          <Link href={`${TOUR_PATH}#tour`} className="btn btn-solid">Take the 3D Tour</Link>
        </div>
      </section>

      <section id="contact" className="sec bg-char bg-[radial-gradient(ellipse_at_80%_100%,rgba(180,154,112,.28),transparent_55%)] text-center text-ivory">
        <div className="wrap">
          <Reveal>
            <h2 className="mb-7 text-[clamp(2.8rem,7vw,6.2rem)]">Your space deserves<br />a thoughtful beginning.</h2>
            <p className="mx-auto mb-10 max-w-[520px] text-ivory/70">
              Tell us what you envision. Let’s create a space that reflects your ideas, your lifestyle and your aspirations.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <EnquiryButton>Start Your Project</EnquiryButton>
              <EnquiryButton className="link-u text-ivory">Let’s Talk About Your Space</EnquiryButton>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
