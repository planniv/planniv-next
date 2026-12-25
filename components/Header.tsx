"use client";

import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, services, TOUR_PATH } from "@/lib/content";
import { EnquiryButton, useEnquiry } from "./EnquiryProvider";
import { Logo } from "./Logo";

export function Header() {
  const pathname = usePathname();
  const { open: openEnquiry } = useEnquiry();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menu]);

  const solid = scrolled && !menu;
  const isActive = (href: string) => (href === "/" ? pathname === "/" : href === TOUR_PATH && pathname === TOUR_PATH);

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${solid ? "bg-ivory/95 text-ink shadow-[0_1px_0_rgba(0,0,0,.08)]" : "text-ivory"}`}>
        <div className="wrap flex h-[72px] items-center justify-between">
          <Logo />
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex gap-9">
              {nav.map((item) => (
                <li key={item.label} className="group static">
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className="relative inline-block py-2 text-[0.76rem] uppercase tracking-[0.15em] after:absolute after:inset-x-0 after:bottom-0.5 after:h-px after:origin-right after:scale-x-0 after:bg-gold after:transition-transform after:duration-500 hover:after:origin-left hover:after:scale-x-100 aria-[current=page]:after:origin-left aria-[current=page]:after:scale-x-100"
                  >
                    {item.label}
                  </Link>
                  {item.label === "Services" && (
                    <div className="invisible absolute left-1/2 top-full grid w-[min(620px,90vw)] -translate-x-1/2 translate-y-2 grid-cols-2 gap-x-8 bg-ivory p-8 text-ink opacity-0 shadow-2xl transition duration-300 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                      {services.map((s) => (
                        <Link key={s.title} href="/#services" className="border-b border-ink/10 py-2.5 text-[0.95rem] transition-all hover:pl-2 hover:text-gold">
                          {s.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </nav>
          <EnquiryButton className="btn btn-solid hidden !px-6 !py-3 lg:inline-flex">Start Your Project</EnquiryButton>
          <button className="grid size-11 place-items-center lg:hidden" aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu} onClick={() => setMenu((m) => !m)}>
            {menu ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menu && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col justify-center bg-char px-[clamp(20px,5vw,72px)] pb-10 pt-24 text-ivory"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.7, 0, 0.2, 1] }}
          >
            {nav.map((item, i) => (
              <motion.div key={item.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.06, duration: 0.6 }}>
                <Link href={item.href} onClick={() => setMenu(false)} className="block font-serif text-[clamp(2.2rem,10vw,3.4rem)] leading-[1.25]">
                  {item.label}
                </Link>
              </motion.div>
            ))}
            <button
              className="btn btn-solid mt-8 self-start"
              onClick={() => {
                setMenu(false);
                openEnquiry();
              }}
            >
              Start Your Project
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
