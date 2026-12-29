"use client";

import { ChevronDown, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { getWhatsAppHref, nav, services, TOUR_PATH } from "@/lib/content";
import { EnquiryButton, useEnquiry } from "./EnquiryProvider";
import { Logo } from "./Logo";

export function WhatsAppIcon({ className = "size-[18px]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.48 0 .12 5.36.12 11.94c0 2.1.55 4.16 1.6 5.97L0 24l6.26-1.64a11.92 11.92 0 0 0 5.8 1.48h.01c6.58 0 11.94-5.36 11.94-11.94a11.86 11.86 0 0 0-3.49-8.42ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.72.97.99-3.62-.24-.37a9.86 9.86 0 0 1-1.51-5.25c0-5.45 4.44-9.89 9.89-9.89 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.86-9.89 9.86Zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48a8.96 8.96 0 0 1-1.66-2.06c-.17-.3-.02-.46.13-.6.14-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
    </svg>
  );
}

const SECTION_IDS = ["about", "services", "projects", "contact"] as const;

export function Header() {
  const pathname = usePathname();
  const { open: openEnquiry } = useEnquiry();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [interiorsOpen, setInteriorsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const [activeHash, setActiveHash] = useState<string>("");

  const whatsappHref = getWhatsAppHref();

  // Track subtle shadow state on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track current hash so #gallery vs 3D Tour highlights cleanly
  useEffect(() => {
    const syncHash = () => setActiveHash(window.location.hash);
    syncHash();
    window.addEventListener("hashchange", syncHash);
    window.addEventListener("popstate", syncHash);
    return () => {
      window.removeEventListener("hashchange", syncHash);
      window.removeEventListener("popstate", syncHash);
    };
  }, [pathname]);

  // Track visible homepage section while scrolling
  useEffect(() => {
    if (pathname !== "/") {
      setActiveSection("");
      return;
    }

    const targets = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (targets.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.05, 0.25, 0.5] },
    );

    targets.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  // Close mobile menu when changing route
  useEffect(() => {
    setMenu(false);
    setInteriorsOpen(false);
  }, [pathname]);

  // Robust cross-browser scroll lock + Escape & desktop resize close
  useEffect(() => {
    if (!menu) return;

    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    const prevTouchAction = document.body.style.touchAction;

    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    document.body.style.touchAction = "none";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenu(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setMenu(false);
    };

    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      document.body.style.touchAction = prevTouchAction;
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [menu]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/" && !activeSection;
    if (href.startsWith("/#")) {
      const id = href.slice(2);
      return pathname === "/" && activeSection === id;
    }
    if (href === `${TOUR_PATH}#gallery`) {
      return pathname === TOUR_PATH && activeHash === "#gallery";
    }
    if (href === TOUR_PATH) {
      return pathname === TOUR_PATH && activeHash !== "#gallery";
    }
    return pathname === href;
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b bg-white pt-[env(safe-area-inset-top)] text-ink transition-shadow duration-300 ${
          scrolled || menu
            ? "border-ink/12 shadow-[0_8px_28px_rgba(30,30,28,0.08)]"
            : "border-ink/8 shadow-[0_1px_0_rgba(30,30,28,0.04)]"
        }`}
      >
        <div className="wrap flex h-[74px] items-center justify-between gap-4">
          <Logo className="shrink-0" />

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-5 xl:gap-8">
              {nav.map((item) => (
                <li key={item.label} className="group static">
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className="relative inline-block whitespace-nowrap py-2 text-[0.76rem] font-normal uppercase tracking-[0.14em] text-ink/80 transition-colors hover:text-ink after:absolute after:inset-x-0 after:bottom-0.5 after:h-[1.5px] after:origin-right after:scale-x-0 after:bg-gold after:transition-transform after:duration-500 hover:after:origin-left hover:after:scale-x-100 aria-[current=page]:text-ink aria-[current=page]:after:origin-left aria-[current=page]:after:scale-x-100"
                  >
                    {item.label}
                  </Link>
                  {item.label === "Interiors" && (
                    <div className="invisible absolute left-1/2 top-full grid w-[min(680px,92vw)] -translate-x-1/2 translate-y-2 grid-cols-2 gap-x-8 gap-y-1 border-t border-ink/10 bg-white p-7 text-ink opacity-0 shadow-[0_24px_60px_rgba(30,30,28,0.14)] transition duration-300 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                      {services.map((s) => (
                        <Link
                          key={s.title}
                          href="/#services"
                          className="group/item border-b border-ink/10 py-3 transition-all hover:pl-1.5"
                        >
                          <span className="block font-serif text-[1.2rem] leading-tight text-ink transition-colors group-hover/item:text-gold">
                            {s.title}
                          </span>
                          <span className="mt-1 block text-xs leading-snug text-grey">
                            {s.summary}
                          </span>
                        </Link>
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="hidden shrink-0 items-center gap-2.5 lg:flex">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with Planniv on WhatsApp"
              className="btn-wa !min-h-[42px] !px-4 !py-2 !text-[0.72rem] xl:!px-5"
            >
              <WhatsAppIcon className="size-[16px] text-[#1f8f4b]" />
              <span>WhatsApp</span>
            </a>
            <EnquiryButton className="btn btn-solid !min-h-[42px] whitespace-nowrap !px-4 !py-2 !text-[0.72rem] xl:!px-5">
              Start Project
            </EnquiryButton>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with Planniv on WhatsApp"
              className="grid size-11 place-items-center border border-ink/20 text-[#1f8f4b] transition hover:border-[#1f8f4b] hover:bg-[#1f8f4b]/6"
            >
              <WhatsAppIcon className="size-[19px]" />
            </a>
            <button
              type="button"
              className="grid size-11 cursor-pointer place-items-center rounded-md text-ink transition hover:bg-ivory"
              aria-label={menu ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menu}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMenu((m) => !m)}
            >
              {menu ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menu && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="fixed inset-x-0 bottom-0 top-[calc(74px+env(safe-area-inset-top))] z-50 flex flex-col overflow-y-auto overscroll-contain bg-white px-[clamp(20px,5vw,40px)] pb-[calc(2rem+env(safe-area-inset-bottom))] pt-5 text-ink touch-pan-y lg:hidden"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <p className="mb-3 text-[0.68rem] uppercase tracking-[0.22em] text-grey">
              Explore Planniv
            </p>

            <nav aria-label="Mobile" className="flex-1">
              <ul className="border-t border-ink/10">
                {nav.map((item, i) => {
                  const active = isActive(item.href);

                  if (item.label === "Interiors") {
                    return (
                      <motion.li
                        key={item.label}
                        className="border-b border-ink/10"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.04 + i * 0.03, duration: 0.3 }}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <Link
                            href={item.href}
                            aria-current={active ? "page" : undefined}
                            onClick={() => setMenu(false)}
                            className={`flex-1 py-3.5 font-serif text-[clamp(1.75rem,7vw,2.3rem)] leading-[1.15] transition-colors ${
                              active ? "text-gold" : "text-ink hover:text-gold"
                            }`}
                          >
                            {item.label}
                          </Link>
                          <button
                            type="button"
                            aria-expanded={interiorsOpen}
                            aria-label={interiorsOpen ? "Collapse interior services" : "Expand interior services"}
                            onClick={() => setInteriorsOpen((v) => !v)}
                            className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-md text-grey transition hover:bg-ivory hover:text-ink"
                          >
                            <ChevronDown
                              size={20}
                              className={`transition-transform duration-300 ${interiorsOpen ? "rotate-180 text-gold" : ""}`}
                              aria-hidden
                            />
                          </button>
                        </div>

                        <AnimatePresence initial={false}>
                          {interiorsOpen && (
                            <motion.ul
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.28, ease: [0.2, 0.7, 0.2, 1] }}
                              className="overflow-hidden"
                            >
                              <li className="pb-4 pl-3">
                                {services.map((s) => (
                                  <Link
                                    key={s.title}
                                    href="/#services"
                                    onClick={() => setMenu(false)}
                                    className="block border-l border-gold/40 py-2.5 pl-4 transition-colors hover:border-gold"
                                  >
                                    <span className="block text-[0.95rem] font-normal text-ink">
                                      {s.title}
                                    </span>
                                    <span className="mt-0.5 block text-xs leading-snug text-grey">
                                      {s.summary}
                                    </span>
                                  </Link>
                                ))}
                              </li>
                            </motion.ul>
                          )}
                        </AnimatePresence>
                      </motion.li>
                    );
                  }

                  return (
                    <motion.li
                      key={item.label}
                      className="border-b border-ink/10"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.04 + i * 0.03, duration: 0.3 }}
                    >
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        onClick={() => setMenu(false)}
                        className={`flex items-center justify-between py-3.5 font-serif text-[clamp(1.75rem,7vw,2.3rem)] leading-[1.15] transition-colors ${
                          active ? "text-gold" : "text-ink hover:text-gold"
                        }`}
                      >
                        <span>{item.label}</span>
                        {active && (
                          <span className="text-[0.65rem] font-sans uppercase tracking-[0.2em] text-gold">
                            Current
                          </span>
                        )}
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            <div className="mt-8 space-y-3 border-t border-ink/10 pt-6">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenu(false)}
                className="btn-wa min-h-[48px] w-full"
              >
                <WhatsAppIcon className="size-[17px] text-[#1f8f4b]" />
                Chat on WhatsApp
              </a>
              <button
                type="button"
                className="btn btn-solid w-full"
                onClick={() => {
                  setMenu(false);
                  openEnquiry();
                }}
              >
                Start Project
              </button>
              <p className="pt-2 text-center text-xs text-grey">
                Residential · Commercial · Modular Kitchens · 3D Visualisation
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
