"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

declare global {
  interface Window { __lenis?: Lenis }
}

function headerOffset() {
  const v = getComputedStyle(document.documentElement).getPropertyValue("--header-offset");
  const h = document.querySelector("header");
  return h ? h.getBoundingClientRect().height : parseFloat(v) || 0;
}

export function scrollToHash(hash: string) {
  const el = hash === "#home" || hash === "#" ? null : document.querySelector<HTMLElement>(hash);
  const lenis = window.__lenis;
  if (!el) {
    if (lenis) lenis.scrollTo(0, { duration: 1.1 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  const top = el.getBoundingClientRect().top + window.scrollY - headerOffset();
  if (lenis) lenis.scrollTo(Math.round(top), { duration: 1.1, force: true });
  else window.scrollTo({ top, behavior: "smooth" });
}

export default function SmoothScroll() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lenis: Lenis | undefined;
    const tick = (t: number) => lenis?.raf(t * 1000);
    if (!reduce) {
      lenis = new Lenis({ lerp: 0.11, smoothWheel: true });
      window.__lenis = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const hash = a.getAttribute("href")!;
      e.preventDefault();
      scrollToHash(hash);
      history.replaceState(null, "", hash === "#home" ? location.pathname : hash);
    };
    document.addEventListener("click", onClick);

    // keep --footer-h equal to the real footer height
    const footer = document.querySelector("footer");
    const ro = new ResizeObserver(() => {
      if (footer) document.documentElement.style.setProperty("--footer-h", `${footer.offsetHeight}px`);
      ScrollTrigger.refresh();
    });
    if (footer) ro.observe(footer);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);

    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("load", refresh);
      ro.disconnect();
      gsap.ticker.remove(tick);
      lenis?.destroy();
      window.__lenis = undefined;
    };
  }, []);
  return null;
}
