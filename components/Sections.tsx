"use client";

import { useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import LiquidImage from "./LiquidImage";
import { DIFFERENCE, PROGRAMS } from "./data";
import BookButton from "./BookButton";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Rises the .rv children of a section once when it enters. Final layout is always reserved. */
function useReveal(scope: React.RefObject<HTMLElement | null>, extra?: (q: gsap.utils.SelectorFunc) => void) {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const q = gsap.utils.selector(scope);
      gsap.from(q(".rv"), {
        y: 28, opacity: 0, duration: 0.6, stagger: 0.07, ease: "power3.out",
        scrollTrigger: { trigger: scope.current, start: "top 78%", once: true },
      });
      extra?.(q);
    });
    return () => mm.revert();
  }, { scope });
}

/* ------------------------------------------------------------------ */
export function Sanctuary() {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);
  return (
    <section id="sanctuary" ref={ref} className="frame bg-cream">
      <div className="wrap">
        <div className="grid h-full min-h-0 flex-1 gap-[var(--gap)] lg:grid-cols-[1.25fr_1fr]">
          <LiquidImage src="/img/aerial.webp" alt="Aerial view of Sukhavati villas in the Bali jungle"
            parallax className="min-h-[320px] rounded-[var(--radius)] lg:min-h-0" />

          <div className="grid min-h-0 grid-rows-[auto_minmax(0,1fr)] gap-[var(--gap)]">
            <div className="rounded-[var(--radius)] bg-cream-2 p-[clamp(20px,2.4vw,36px)]">
              <h2 className="rv title">Award-winning <em>Ayurvedic</em> healing &amp; transformation</h2>
              <p className="rv lead mt-3">A boutique retreat for deep restoration in a serene natural sanctuary.</p>
              <div className="rv mt-5 flex flex-wrap items-center gap-3">
                <a href="#space" className="btn">Explore our space</a>
                <a href="#programs" className="btn btn-ghost">Find my journey</a>
              </div>
            </div>
            <div className="grid min-h-[240px] grid-cols-[0.9fr_1fr_1fr] gap-[var(--gap)] lg:min-h-0">
              <div className="rv grid place-items-center rounded-[var(--radius)] bg-cream-2 p-4 [perspective:600px]">
                <img src="/img/award-2025.webp" alt="2025 Personalised Spa winner" width={756} height={700}
                  className="w-[86%] max-w-[170px] transition-transform duration-700 hover:[transform:rotateY(180deg)]" loading="lazy" />
              </div>
              <LiquidImage src="/img/detail.webp" alt="Ayurvedic massage" className="rounded-[var(--radius)]" />
              <LiquidImage src="/img/treatment.webp" alt="Guests relaxing by the pool" className="rounded-[var(--radius)]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
export function Programs() {
  const ref = useRef<HTMLElement>(null);
  const [flipped, setFlipped] = useState<number | null>(null);
  useReveal(ref, (q) => {
    gsap.from(q(".prog-card"), {
      rotateY: -75, rotateX: 8, z: -200, opacity: 0, duration: 1.3, stagger: 0.18, ease: "power3.out",
      transformOrigin: "left center",
      scrollTrigger: { trigger: ref.current, start: "top 70%", once: true },
    });
  });

  return (
    <section id="programs" ref={ref} className="frame bg-olive-deep text-cream">
      <div className="wrap">
        <div className="mb-[var(--gap)] flex flex-wrap items-end justify-between gap-4">
          <h2 className="rv title max-w-[18ch] text-cream">Tailored experiences, <em className="!text-sage">lasting</em> transformations</h2>
          <p className="rv lead text-cream/75 lg:text-right">Begin gently or go deeper — every stay is tailored to you.</p>
        </div>

        <div className="grid min-h-0 flex-1 gap-[var(--gap)] [perspective:1600px] md:grid-cols-2">
          {PROGRAMS.map((p, i) => (
            <div key={p.title}
              className={`prog-card flip min-h-[440px] cursor-pointer md:min-h-0 ${flipped === i ? "is-flipped" : ""}`}
              onClick={() => setFlipped(flipped === i ? null : i)}
              role="button" tabIndex={0} aria-pressed={flipped === i}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setFlipped(flipped === i ? null : i))}
            >
              <div className="flip-inner">
                <div className="flip-face">
                  <img src={p.img} alt={p.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(20,21,17,0.85))]" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-[clamp(20px,2.4vw,34px)]">
                    <div>
                      <h3 className="text-[clamp(1.7rem,2.6vw,2.6rem)] font-light leading-none">{p.title}</h3>
                      <p className="mt-3 inline-block rounded-full bg-cream/15 px-4 pb-1.5 pt-2 text-[15px] backdrop-blur-md">{p.days}</p>
                    </div>
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-cream/50 text-xl" aria-hidden="true">↻</span>
                  </div>
                </div>
                <div className="flip-face flip-back grid grid-rows-[minmax(0,1fr)_auto] bg-cream text-olive-deep">
                  <div className="relative min-h-0">
                    <img src={p.back} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                  </div>
                  <div className="p-[clamp(20px,2.2vw,32px)]">
                    <h3 className="text-[clamp(1.5rem,2.1vw,2.1rem)] font-light leading-none">{p.title}</h3>
                    <p className="mt-3 max-w-[44ch] text-[16px] leading-snug">{p.text}</p>
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <ul className="flex flex-wrap gap-2">
                        {p.points.map((pt) => (
                          <li key={pt} className="rounded-full border border-olive/30 px-3 pb-1 pt-1.5 text-[13px]">{pt}</li>
                        ))}
                      </ul>
                      <BookButton label="Enquire" onClick={(e) => e.stopPropagation()} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
export function Difference() {
  const ref = useRef<HTMLElement>(null);
  const [flipped, setFlipped] = useState<number | null>(null);
  useReveal(ref, (q) => {
    // image flip-in: each tile turns over from its back face as the section enters
    gsap.fromTo(q(".diff-tile .flip-inner"), { rotateY: 180 }, {
      rotateY: 0, duration: 1.1, ease: "power3.inOut",
      stagger: { each: 0.09, grid: [2, 4], from: "start" },
      clearProps: "transform",
      scrollTrigger: { trigger: ref.current, start: "top 65%", once: true },
    });
  });

  return (
    <section id="experience" ref={ref} className="frame bg-cream">
      <div className="wrap">
        <div className="mb-[var(--gap)] flex flex-wrap items-end justify-between gap-4">
          <h2 className="rv title max-w-[22ch]">A sanctuary for true <em>wellbeing</em> and healing</h2>
          <div className="rv"><BookButton label="Book Now" /></div>
        </div>
        <div className="grid min-h-0 flex-1 auto-rows-[220px] grid-cols-2 gap-[var(--gap)] lg:auto-rows-auto lg:grid-cols-4 lg:grid-rows-2">
          {DIFFERENCE.map((d, i) => (
            <div key={d.title}
              className={`diff-tile flip min-h-0 cursor-pointer ${flipped === i ? "is-flipped" : ""}`}
              onClick={() => setFlipped(flipped === i ? null : i)}
              role="button" tabIndex={0} aria-pressed={flipped === i}
              aria-label={`${d.title}: ${d.text}`}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setFlipped(flipped === i ? null : i))}
            >
              <div className="flip-inner">
                <div className="flip-face">
                  <img src={d.img} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-[var(--ease)]" />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_50%,rgba(20,21,17,0.75))]" />
                  <h3 className="absolute inset-x-0 bottom-0 p-4 text-[clamp(1.05rem,1.35vw,1.35rem)] font-normal leading-tight text-cream">{d.title}</h3>
                </div>
                <div className="flip-face flip-back flex flex-col justify-between bg-olive p-[clamp(14px,1.6vw,24px)] text-cream">
                  <svg viewBox="0 0 40 40" className="h-8 w-8 opacity-70" aria-hidden="true">
                    <path d="M6 34C6 18 16 6 34 6c0 18-12 28-28 28Zm0 0L24 16" fill="none" stroke="currentColor" strokeWidth="1.4" />
                  </svg>
                  <div>
                    <h3 className="text-[clamp(1.05rem,1.35vw,1.35rem)] leading-tight">{d.title}</h3>
                    <p className="mt-2 text-[15px] leading-snug text-cream/80">{d.text}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
