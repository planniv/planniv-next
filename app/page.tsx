import Link from "next/link";
import Image from "next/image";
import { EnquiryButton } from "@/components/EnquiryProvider";
import { WhatsAppIcon } from "@/components/Header";
import { HomeHero } from "@/components/HomeHero";
import { Materials } from "@/components/Materials";
import { Projects } from "@/components/Projects";
import { Mask, Reveal } from "@/components/Reveal";
import { Services } from "@/components/Services";
import { Timeline } from "@/components/Timeline";
import { getWhatsAppHref, steps, TOUR_PATH, why } from "@/lib/content";
import { renderSrc } from "@/lib/renders";

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Planniv Interior",
  description: "Contemporary interior design studio for residential and commercial spaces.",
};

export default function Home() {
  const whatsappHref = getWhatsAppHref();

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      <HomeHero />

      <section id="about" className="sec">
        <div className="wrap grid items-center gap-12 md:grid-cols-[5fr_6fr] md:gap-[clamp(40px,7vw,110px)]">
          <div className="relative mb-6 pb-8 md:mb-0 md:pb-0">
            <Mask className="relative aspect-[4/5] overflow-hidden bg-beige">
              <Image
                src={renderSrc("06")}
                alt="Bedroom with a fluted timber headboard wall and soft cove lighting"
                fill
                sizes="(min-width:768px) 40vw, 92vw"
                className="object-cover"
              />
            </Mask>
            <Mask className="absolute bottom-0 right-2 aspect-square w-[42%] overflow-hidden border-[8px] border-ivory bg-beige sm:right-4 md:-bottom-[8%] md:right-[-10%] md:border-[10px]">
              <Image
                src={renderSrc("05")}
                alt="Book-matched marble wall with panelled detailing"
                fill
                sizes="(min-width:768px) 20vw, 40vw"
                className="object-cover"
              />
            </Mask>
          </div>
          <Reveal>
            <span className="eyebrow">The Planniv philosophy</span>
            <h2 className="h2 mb-7">
              Good design is not just seen.
              <br />
              It is experienced.
            </h2>
            <p className="mb-4 max-w-[540px] leading-relaxed text-grey">
              At Planniv, we believe every home and workspace has a story waiting to take shape. Our approach unites thoughtful space planning, refined material choices, realistic 3D visualisation and meticulous execution so every room feels personal, functional and calm.
            </p>
            <p className="mb-6 max-w-[540px] leading-relaxed text-grey">
              Rather than chasing short-lived trends, we focus on clear circulation, honest storage, layered lighting and proportions that feel effortless to live with every day — from the very first layout sketch to final handover.
            </p>
            <ul className="mb-8 grid gap-3 border-t border-ink/15 pt-6 text-sm text-ink/85 sm:grid-cols-2">
              <li>Plan layouts before picking finishes</li>
              <li>Preview materials &amp; lighting in 3D</li>
              <li>Custom storage built to exact walls</li>
              <li>Coordinated execution &amp; detailing</li>
            </ul>
            <Link href="/#why" className="link-u inline-block">
              Discover Why Planniv
            </Link>
          </Reveal>
        </div>
      </section>

      <section id="services" className="sec bg-beige">
        <div className="wrap">
          <Reveal>
            <span className="eyebrow">What we do</span>
            <h2 className="h2">
              Every space.
              <br />
              A thoughtful approach.
            </h2>
            <p className="mt-5 max-w-[580px] text-grey">
              Select any service below to see how we approach the scope and what deliverables you receive at each stage.
            </p>
          </Reveal>
          <Services />
        </div>
      </section>

      <section id="projects" className="sec">
        <div className="wrap">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6 md:mb-14">
            <Reveal>
              <span className="eyebrow">Our selected designs</span>
              <h2 className="h2">
                Designed with intention.
                <br />
                Created to be lived in.
              </h2>
              <p className="mt-4 max-w-[540px] text-grey">
                Tap any concept below to explore its layout logic, material direction and lighting plan in detail.
              </p>
            </Reveal>
            <Link href={`${TOUR_PATH}#gallery`} className="link-u">
              View All 3D Designs
            </Link>
          </div>
          <Projects />
          <p className="mt-10 text-sm text-grey">
            Sample concepts shown using 3D design visualisations. Replace with verified project photography when ready.
          </p>
        </div>
      </section>

      <section className="sec bg-char text-ivory">
        <div className="wrap">
          <Reveal>
            <span className="eyebrow">From idea to reality</span>
            <h2 className="h2 mb-6">
              Thoughtfully planned.
              <br />
              Precisely executed.
            </h2>
            <p className="mb-14 max-w-[560px] text-ivory/70 md:mb-20">
              A clear five-step workflow keeps you informed at every milestone, so decisions happen calmly on screen before work starts on site.
            </p>
          </Reveal>
          <Timeline steps={steps} />
        </div>
      </section>

      <section className="sec">
        <div className="wrap mb-10 md:mb-12">
          <Reveal>
            <span className="eyebrow">Materials &amp; finishes</span>
            <h2 className="h2 max-w-[14ch]">Character lives in the details.</h2>
            <p className="mt-5 max-w-[540px] text-grey">
              Wood grain, marble veining, textured surfaces and warm lighting work together to define how a room feels from morning to evening.
            </p>
          </Reveal>
        </div>
        <Materials />
      </section>

      <section id="why" className="sec bg-beige">
        <div className="wrap grid gap-10 md:grid-cols-[0.95fr_1.45fr] md:gap-[clamp(40px,7vw,100px)]">
          <Reveal>
            <span className="eyebrow">Why Planniv</span>
            <h2 className="h2">Design decisions with purpose.</h2>
            <p className="mt-5 max-w-[420px] text-grey">
              Every recommendation — from wardrobe depth to warm cove temperature — is tied back to how comfortably the space works for you.
            </p>
          </Reveal>
          <Reveal>
            <ul className="grid gap-x-10 sm:grid-cols-2">
              {why.map((item) => (
                <li key={item.title} className="border-t border-ink/15 py-6">
                  <h3 className="font-serif text-[1.6rem] leading-tight text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[0.9rem] leading-relaxed text-grey">
                    {item.text}
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="sec bg-beige pt-0">
        <div className="wrap flex flex-wrap items-end justify-between gap-8 border-t border-ink/15 pt-14 md:pt-20">
          <Reveal className="max-w-[640px]">
            <span className="eyebrow">3D design visualisation</span>
            <h2 className="h2 mb-5">See it in 3D before it is built.</h2>
            <p className="leading-relaxed text-grey">
              Photorealistic renders and our guided virtual home tour let you review room proportions, furniture circulation, material pairings and warm evening lighting before execution begins — so every decision is made with confidence.
            </p>
          </Reveal>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link href={`${TOUR_PATH}#tour`} className="btn btn-solid w-full sm:w-auto">
              Take the 3D Tour
            </Link>
            <Link href={`${TOUR_PATH}#gallery`} className="btn w-full sm:w-auto">
              Browse 3D Gallery
            </Link>
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="sec bg-char bg-[radial-gradient(ellipse_at_80%_100%,rgba(180,154,112,.28),transparent_55%)] text-center text-ivory"
      >
        <div className="wrap">
          <Reveal>
            <span className="eyebrow">Let’s start a conversation</span>
            <h2 className="mb-6 text-[clamp(2.4rem,6.8vw,6rem)]">
              Your space deserves
              <br />
              a thoughtful beginning.
            </h2>
            <p className="mx-auto mb-10 max-w-[540px] leading-relaxed text-ivory/75">
              Tell us about your home, kitchen, office or renovation idea. Message us directly on WhatsApp or send a quick enquiry to plan your next step together.
            </p>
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
              <EnquiryButton className="btn btn-solid w-full sm:w-auto">
                Start Your Project
              </EnquiryButton>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
