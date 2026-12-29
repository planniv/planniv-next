import Link from "next/link";
import { getWhatsAppHref, nav, services } from "@/lib/content";
import { EnquiryButton } from "./EnquiryProvider";
import { WhatsAppIcon } from "./Header";
import { Logo } from "./Logo";

export function Footer() {
  const whatsappHref = getWhatsAppHref();

  return (
    <footer className="border-t border-ivory/10 bg-char pb-[calc(2.25rem+env(safe-area-inset-bottom))] pt-16 text-ivory sm:pt-20">
      <div className="wrap">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.8fr_1fr_1.1fr_1.4fr]">
          <div className="sm:col-span-2 lg:col-span-1">
            <Logo />
            <p className="mt-5 max-w-xs text-[0.92rem] leading-relaxed text-ivory/65">
              Spaces are more than structures. They are thoughtful experiences shaped around the way people live, work and feel.
            </p>
          </div>

          <FooterCol title="Navigate">
            {nav.map((n) => (
              <li key={n.label}>
                <Link href={n.href} className="inline-block py-0.5 transition hover:text-gold">
                  {n.label}
                </Link>
              </li>
            ))}
          </FooterCol>

          <FooterCol title="Interiors &amp; Services">
            {services.map((s) => (
              <li key={s.title}>
                <Link href="/#services" className="inline-block py-0.5 transition hover:text-gold">
                  {s.title}
                </Link>
              </li>
            ))}
          </FooterCol>

          <FooterCol title="Contact">
            <li className="leading-relaxed text-ivory/60">
              Reach out to discuss your floor plan, ideas, 3D visuals or project scope.
            </li>
            <li className="pt-2">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border-b border-ivory/30 pb-1 text-[0.76rem] uppercase tracking-[0.16em] text-ivory transition hover:border-[#4cc37a] hover:text-white"
              >
                <WhatsAppIcon className="size-[15px] text-[#4cc37a]" />
                Chat on WhatsApp
              </a>
            </li>
            <li className="pt-1">
              <EnquiryButton className="link-u text-ivory">Send an enquiry</EnquiryButton>
            </li>
            <li className="pt-3 text-xs text-ivory/45">
              Instagram · LinkedIn · Facebook (links to be added)
            </li>
          </FooterCol>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-ivory/10 pt-6 text-[0.82rem] text-ivory/55 sm:mt-16 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <span className="font-serif text-[clamp(1.45rem,4vw,2.6rem)] leading-tight text-ivory">
            PLANNIV — Spaces with purpose.
          </span>
          <span>© {new Date().getFullYear()} Planniv Interior · All rights reserved</span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="mb-4 text-[0.7rem] uppercase tracking-[0.24em] text-gold">{title}</h4>
      <ul className="space-y-2 text-[0.9rem] text-ivory/65">{children}</ul>
    </div>
  );
}
