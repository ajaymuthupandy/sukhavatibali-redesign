"use client";

import { useEffect, useState } from "react";
import { NAV } from "./data";
import BookButton from "./BookButton";
import { scrollToHash } from "./SmoothScroll";

export default function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setSolid(window.scrollY > window.innerHeight * 0.55);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (open) window.__lenis?.stop(); else window.__lenis?.start();
  }, [open]);

  const go = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    e.stopPropagation();
    setOpen(false);
    // wait one frame so the menu is gone and scrolling is unlocked
    requestAnimationFrame(() => requestAnimationFrame(() => scrollToHash(href)));
  };

  const dark = solid || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 h-[var(--header-h)] transition-[background-color,box-shadow,color] duration-500 ${
        dark ? "bg-cream/90 text-olive shadow-[0_1px_0_rgba(82,84,72,0.12)] backdrop-blur-xl" : "bg-transparent text-cream"
      }`}
    >
      <div className="wrap flex h-full items-center justify-between gap-6">
        <a href="#home" aria-label="Sukhavati — back to top" className="relative block h-[38px] w-[176px] shrink-0">
          <img src="/img/logo-white.webp" alt="Sukhavati Ayurveda Wellness Retreat" width={1000} height={215}
            className={`absolute inset-0 h-full w-full object-contain object-left transition-opacity duration-500 ${dark ? "opacity-0" : "opacity-100"}`} />
          <img src="/img/logo.webp" alt="" aria-hidden="true" width={1000} height={215}
            className={`absolute inset-0 h-full w-full object-contain object-left transition-opacity duration-500 ${dark ? "opacity-100" : "opacity-0"}`} />
        </a>

        <nav className="hidden items-center gap-[clamp(18px,2.4vw,40px)] lg:flex" aria-label="Main">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} onClick={(e) => go(e, n.href)}
              className="group relative py-2 text-[length:var(--nav-size)] tracking-[0.06em]">
              {n.label}
              <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-current transition-transform duration-500 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <BookButton light={!dark} className="max-sm:!hidden" />
          <button type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}
            onClick={() => setOpen((o) => !o)} className="grid h-11 w-11 place-items-center lg:hidden">
            <span className="relative block h-3 w-7">
              <span className={`absolute left-0 top-0 h-px w-full bg-current transition-transform duration-500 ${open ? "translate-y-1.5 rotate-45" : ""}`} />
              <span className={`absolute bottom-0 left-0 h-px w-full bg-current transition-transform duration-500 ${open ? "-translate-y-1.5 -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </div>

      {/* mobile menu — removed from the tree when closed so it can never block clicks */}
      {open && (
        <div className="fixed inset-x-0 bottom-0 top-[var(--header-h)] z-40 flex flex-col justify-between bg-cream px-[var(--gutter)] pb-10 pt-6 text-olive lg:hidden">
          <nav className="flex flex-col" aria-label="Mobile">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} onClick={(e) => go(e, n.href)}
                className="border-b border-olive/15 py-4 text-[28px] font-light">
                {n.label}
              </a>
            ))}
          </nav>
          <BookButton className="justify-between" />
        </div>
      )}
    </header>
  );
}
