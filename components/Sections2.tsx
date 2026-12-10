"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import LiquidImage from "./LiquidImage";
import { EMAIL, GUESTS, NAV, SPACE } from "./data";
import BookButton from "./BookButton";

gsap.registerPlugin(ScrollTrigger, useGSAP);

function useReveal(scope: React.RefObject<HTMLElement | null>) {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(gsap.utils.selector(scope)(".rv"), {
        y: 28, opacity: 0, duration: 0.6, stagger: 0.07, ease: "power3.out",
        scrollTrigger: { trigger: scope.current, start: "top 78%", once: true },
      });
    });
    return () => mm.revert();
  }, { scope });
}

/* ------------------------------------------------------------------ */
export function Guests() {
  const ref = useRef<HTMLElement>(null);
  const disp = useRef<SVGFEDisplacementMapElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const busy = useRef(false);
  useReveal(ref);

  const show = useCallback((next: number) => {
    if (busy.current || next === active || !stage.current) return;
    busy.current = true;
    const imgs = stage.current.querySelectorAll<HTMLElement>(".g-img");
    const s = { v: 0 };
    const set = () => {
      disp.current?.setAttribute("scale", String(s.v));
      stage.current!.style.filter = s.v > 0.5 ? "url(#guest-liquid)" : "none";
    };
    const tl = gsap.timeline({ onComplete: () => { busy.current = false; } });
    tl.to(s, { v: 140, duration: 0.55, ease: "power2.in", onUpdate: set })
      .to(imgs[active], { opacity: 0, scale: 1.06, duration: 0.7, ease: "power2.inOut" }, 0.2)
      .fromTo(imgs[next], { opacity: 0, scale: 1.12 }, { opacity: 1, scale: 1, duration: 0.9, ease: "power3.out" }, 0.25)
      .to(s, { v: 0, duration: 0.9, ease: "power3.out", onUpdate: set }, 0.55);
    const q = ref.current!.querySelector(".g-quote");
    if (q) gsap.fromTo(q, { opacity: 0, y: 18, filter: "blur(6px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.8, delay: 0.35, ease: "power3.out" });
    setActive(next);
  }, [active]);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => show((active + 1) % GUESTS.length), 5600);
    return () => clearTimeout(t);
  }, [active, paused, show]);

  const g = GUESTS[active];

  return (
    <section id="guests" ref={ref} className="frame bg-cream-2"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <svg className="absolute h-0 w-0" aria-hidden="true">
        <filter id="guest-liquid" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.01 0.024" numOctaves="2" seed="11" result="n" />
          <feDisplacementMap ref={disp} in="SourceGraphic" in2="n" scale="0" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      <div className="wrap">
        <div className="grid min-h-0 flex-1 gap-[var(--gap)] lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <div ref={stage} className="relative min-h-[420px] overflow-hidden rounded-[var(--radius)] bg-olive lg:min-h-0">
            {GUESTS.map((x, i) => (
              <img key={x.name} src={x.img} alt={i === active ? `${x.name}, ${x.role}` : ""} loading="lazy"
                className={`g-img absolute inset-0 h-full w-full object-cover object-[50%_22%] ${i === 0 ? "opacity-100" : "opacity-0"}`} />
            ))}
          </div>

          <div className="flex min-h-0 flex-col justify-between gap-6 rounded-[var(--radius)] bg-cream p-[clamp(22px,3vw,48px)]">
            <h2 className="rv title">What our <em>guests</em> are saying</h2>
            <figure className="rv" aria-live="polite">
              <blockquote className="g-quote text-[clamp(1.5rem,2.5vw,2.5rem)] font-light leading-[1.2]">
                “{g.quote}”
              </blockquote>
              <figcaption className="mt-5">
                <span className="block text-[19px]">{g.name}</span>
                <span className="caps text-[12px] text-olive/70">{g.role}</span>
              </figcaption>
            </figure>
            <div className="rv grid grid-cols-4 gap-[var(--gap)]">
              {GUESTS.map((x, i) => (
                <button key={x.name} type="button" onClick={() => show(i)} aria-label={`Show ${x.name}`}
                  className={`group relative aspect-[4/5] overflow-hidden rounded-2xl transition-[opacity,transform] duration-500 ${
                    i === active ? "opacity-100 ring-2 ring-olive ring-offset-2 ring-offset-cream" : "opacity-55 hover:opacity-90"
                  }`}>
                  <img src={x.img} alt="" loading="lazy" className="h-full w-full object-cover object-[50%_20%] transition-transform duration-700 group-hover:scale-105" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
export function Space() {
  const ref = useRef<HTMLElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  useReveal(ref);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // the ring turns as the section scrolls through the viewport (no pinning)
      gsap.fromTo(ring.current, { rotateY: 40 }, {
        rotateY: -320, ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: 1 },
      });
    });
    return () => mm.revert();
  }, { scope: ref });

  const n = SPACE.length;
  return (
    <section id="space" ref={ref} className="frame bg-olive text-cream">
      <div className="wrap">
        <div className="grid min-h-0 flex-1 grid-rows-[minmax(0,1fr)_auto] items-stretch gap-[var(--gap)] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)] lg:grid-rows-1">
          <div className="flex min-h-0 flex-col gap-[clamp(14px,2vh,24px)]">
            <div>
              <h2 className="rv title text-cream">Rejuvenate in a luxurious, <em className="!text-sage">secluded</em> sanctuary</h2>
              <p className="rv lead mt-4 text-cream/80">
                A quiet Balinese village of jungle, flowing river, rice paddies and open skies — where silence becomes part of healing.
              </p>
            </div>
            <ul className="rv grid min-h-[150px] flex-1 grid-cols-3 gap-[var(--gap)]">
              {[["River", "/img/care.webp"], ["Villas", "/img/villa.webp"], ["Pools", "/img/pool-villa.webp"]].map(([t, s]) => (
                <li key={t} className="relative min-h-0 overflow-hidden rounded-[var(--radius)]">
                  <LiquidImage src={s} alt={t} className="h-full w-full" />
                  <span className="pointer-events-none absolute bottom-3 left-3 text-[15px] tracking-[0.1em] uppercase">{t}</span>
                </li>
              ))}
            </ul>
            <div className="rv flex flex-wrap gap-3">
              <BookButton light label="Book Your Villa" />
              <a href="#contact" className="btn btn-ghost on-dark text-cream">Plan a visit</a>
            </div>
          </div>

          <div className="ring-stage relative grid h-[270px] place-items-center overflow-hidden rounded-[var(--radius)] bg-olive-deep lg:h-auto lg:min-h-0"
            style={{ ["--w" as string]: "clamp(96px, min(10vw, 22vh), 180px)" }}>
            <div className="blob absolute h-[70%] w-[70%] bg-[radial-gradient(circle_at_40%_40%,rgba(193,196,179,0.35),transparent_65%)]" aria-hidden="true" />
            <div ref={ring} className="ring relative h-[calc(var(--w)*1.4)] w-[var(--w)] [transform:rotateX(-9deg)]">
              {SPACE.map((s, i) => (
                <div key={s} className="absolute inset-0 overflow-hidden rounded-2xl ring-1 ring-cream/10 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)]"
                  style={{ transform: `rotateY(${(360 / n) * i}deg) translateZ(calc(var(--w) * 1.95))` }}>
                  <img src={s} alt="" loading="lazy" className="h-full w-full object-cover" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
export function Contact() {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);
  return (
    <section id="contact" ref={ref} className="frame frame-last bg-cream">
      <div className="wrap">
        <div className="grid min-h-0 flex-1 gap-[var(--gap)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
          <LiquidImage src="/img/space-1.webp" alt="Copper bath ritual at Sukhavati"
            className="blob min-h-[280px] lg:min-h-0" imgClassName="object-[50%_60%]" />
          <div className="flex min-h-0 flex-col justify-center gap-5 rounded-[var(--radius)] bg-cream-2 p-[clamp(22px,3vw,48px)]">
            <h2 className="rv title">Begin your journey to <em>lasting</em> wellbeing</h2>
            <p className="rv lead">Authentic Ayurveda in a luxury setting, designed around you. Our team will guide every step.</p>
            <div className="rv flex flex-wrap gap-3">
              <BookButton label="Enquire via WhatsApp" />
              <a href={`mailto:${EMAIL}`} className="btn btn-ghost">Email us</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
export function Footer() {
  return (
    <footer className="bg-olive-deep text-cream">
      <div className="wrap py-4">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-b border-cream/15 pb-4">
          <a href="#home" aria-label="Back to top" className="block w-[160px]">
            <img src="/img/logo-white.webp" alt="Sukhavati Ayurveda Wellness Retreat" width={1000} height={215} loading="lazy" />
          </a>
          <nav className="flex flex-wrap gap-x-7 gap-y-1 text-[length:var(--nav-size)]" aria-label="Footer">
            {NAV.map((n) => <a key={n.href} href={n.href} className="hover:text-sage">{n.label}</a>)}
          </nav>
          <div className="flex gap-6 text-[length:var(--nav-size)]">
            <a href="https://www.instagram.com/sukhavati_bali/" target="_blank" rel="noopener" className="hover:text-sage">Instagram</a>
            <a href="https://www.facebook.com/Sukhavatibali/" target="_blank" rel="noopener" className="hover:text-sage">Facebook</a>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 pt-3 text-[14px] text-cream/70">
          <p>Mengwi, Badung, Bali</p>
          <a href="tel:+623619006128" className="hover:text-cream">+62 361 900 6128</a>
          <a href="https://wa.me/6282189831478" target="_blank" rel="noopener" className="hover:text-cream">WhatsApp +62 821 8983 1478</a>
          <a href={`mailto:${EMAIL}`} className="hover:text-cream">{EMAIL}</a>
          <p className="text-cream/45">© 2026 Sukhavati Ayurvedic Wellness Retreat</p>
        </div>
      </div>
    </footer>
  );
}
