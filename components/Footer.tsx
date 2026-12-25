import Link from "next/link";
import { nav, services } from "@/lib/content";
import { EnquiryButton } from "./EnquiryProvider";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-ivory/10 bg-char pb-9 pt-20 text-ivory">
      <div className="wrap">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1.3fr]">
          <div className="sm:col-span-2 lg:col-span-1">
            <Logo />
            <p className="mt-5 max-w-xs text-[0.92rem] text-ivory/65">
              Spaces are more than structures. They are experiences shaped around the way people live, work and feel.
            </p>
          </div>
          <FooterCol title="Navigate">
            {nav.map((n) => (
              <li key={n.label}><Link href={n.href} className="hover:text-gold">{n.label}</Link></li>
            ))}
          </FooterCol>
          <FooterCol title="Services">
            {services.map((s) => (<li key={s.title}>{s.title}</li>))}
          </FooterCol>
          <FooterCol title="Contact">
            {/* TODO: add real address, phone, email and social profile links */}
            <li>Contact details to be added</li>
            <li><EnquiryButton className="link-u text-ivory">Send an enquiry</EnquiryButton></li>
            <li className="pt-3 text-xs text-ivory/45">Instagram · LinkedIn · Facebook (links to be added)</li>
          </FooterCol>
        </div>
        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-ivory/10 pt-6 text-[0.82rem] text-ivory/55">
          <span className="font-serif text-[clamp(1.6rem,4vw,2.8rem)] text-ivory">PLANNIV — Spaces with purpose.</span>
          <span>© {new Date().getFullYear()} Planniv Interior · Privacy policy · Terms and conditions</span>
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
