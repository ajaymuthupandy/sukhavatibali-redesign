"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import BookButton from "./BookButton";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.timeline({ defaults: { ease: "power3.out" } })
        .from(".hero-fade", { y: 24, opacity: 0, stagger: 0.1, duration: 0.9 }, 0.3)
        .from(".hero-badge", { rotateY: 180, opacity: 0, duration: 1.4 }, 0.9);

      // video drifts slower than the page and dims as you leave — stays inside the hero
      gsap.to(".hero-media", {
        yPercent: 12, scale: 1.08, ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
    });

    // light pools inside each glass piece where the pointer is
    const glass = (e: PointerEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>(".lg");
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    root.current!.addEventListener("pointermove", glass);

    // 3D tilt on the award badge
    const badge = root.current!.querySelector<HTMLElement>(".hero-badge");
    const move = (e: PointerEvent) => {
      if (!badge) return;
      const r = badge.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) / r.width;
      const y = (e.clientY - (r.top + r.height / 2)) / r.height;
      gsap.to(badge, { rotateY: x * 22, rotateX: -y * 22, duration: 0.6, ease: "power2.out" });
    };
    const reset = () => badge && gsap.to(badge, { rotateY: 0, rotateX: 0, duration: 0.8 });
    badge?.addEventListener("pointermove", move);
    badge?.addEventListener("pointerleave", reset);
    return () => {
      mm.revert();
      badge?.removeEventListener("pointermove", move);
      badge?.removeEventListener("pointerleave", reset);
      root.current?.removeEventListener("pointermove", glass);
    };
  }, { scope: root });

  return (
    <section id="home" ref={root} className="relative h-[100svh] min-h-[560px] overflow-clip bg-olive-deep text-cream">
      <svg className="absolute h-0 w-0" aria-hidden="true">
        <filter id="glass-refract" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.012 0.018" numOctaves="2" seed="4" result="t" />
          <feGaussianBlur in="t" stdDeviation="2" result="tb" />
          <feDisplacementMap in="SourceGraphic" in2="tb" scale="38" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>

      <div className="hero-media absolute inset-0 origin-top">
        <video
          autoPlay muted loop playsInline preload="metadata" poster="/media/hero-poster.webp"
          disablePictureInPicture disableRemotePlayback aria-hidden="true" tabIndex={-1}
          className="h-full w-full object-cover"
        >
          <source src="/media/hero.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(26,27,22,0.55)_0%,rgba(26,27,22,0.12)_32%,rgba(26,27,22,0.25)_58%,rgba(26,27,22,0.82)_100%)]" />

      <div className="wrap relative flex h-full flex-col justify-end pb-[clamp(22px,4vh,44px)] pt-[var(--header-h)]">
        <div className="grid items-end gap-[clamp(20px,3vw,48px)] lg:grid-cols-[minmax(0,1.2fr)_minmax(340px,0.8fr)]">
          <div>
            <h1 className="sr-only">Welcome to Sukhavati — Ayurveda Wellness Retreat, Bali</h1>
          </div>

          <div className="hero-fade lg lg-big lg-refract overflow-hidden rounded-[28px] p-[clamp(18px,2vw,28px)]">
            <div className="blob pointer-events-none absolute -right-16 -top-20 h-52 w-52 bg-sage/25 blur-2xl" aria-hidden="true" />
            <div className="relative flex items-center gap-5">
              <div className="hero-badge w-[clamp(82px,7vw,108px)] shrink-0 [transform-style:preserve-3d]">
                <img src="/img/award-2026.webp" alt="2026 World Luxury Spa Awards winner" width={800} height={808}
                  className="w-full drop-shadow-[0_14px_28px_rgba(0,0,0,0.45)]" />
              </div>
              <p className="text-[clamp(1rem,1.15vw,1.12rem)] leading-[1.5] text-cream/90">
                Personalised Ayurvedic healing journeys that restore balance and long-term wellbeing.
              </p>
            </div>
            <div className="relative mt-5 flex flex-wrap items-center gap-3 border-t border-cream/15 pt-5 [&>*]:grow">
              <BookButton light className="justify-between" />
              <a href="#programs" className="btn btn-ghost on-dark justify-center text-cream">Explore Programs</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
