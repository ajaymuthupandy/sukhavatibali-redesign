"use client";

import { useId, useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Props = {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  reveal?: boolean;
  ripple?: boolean;
  parallax?: boolean;
  eager?: boolean;
};

/**
 * Image with a liquid (SVG turbulence + displacement) reveal on scroll and a ripple on hover.
 * The filter is attached only while animating, so idle images cost nothing.
 */
export default function LiquidImage({
  src, alt, className = "", imgClassName = "", reveal = true, ripple = true, parallax = false, eager = false,
}: Props) {
  const id = useId().replace(/:/g, "");
  const box = useRef<HTMLDivElement>(null);
  const disp = useRef<SVGFEDisplacementMapElement>(null);
  const turb = useRef<SVGFETurbulenceElement>(null);
  const state = useRef({ scale: 0, freq: 0.012 });

  const apply = () => {
    const s = state.current;
    disp.current?.setAttribute("scale", String(s.scale));
    turb.current?.setAttribute("baseFrequency", `${s.freq} ${s.freq * 1.6}`);
    if (box.current) box.current.style.filter = s.scale > 0.5 ? `url(#lq-${id})` : "none";
  };

  const { contextSafe } = useGSAP(() => {
    const img = box.current!.querySelector("img")!;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      if (reveal) {
        state.current.scale = 0;
        gsap.timeline({ scrollTrigger: { trigger: box.current, start: "top 88%", once: true } })
          .fromTo(state.current, { scale: 120, freq: 0.02 }, { scale: 0, freq: 0.008, duration: 1.5, ease: "power3.out", onUpdate: apply }, 0)
          .fromTo(img, { scale: 1.18, opacity: 0.001 }, { scale: 1, opacity: 1, duration: 1.4, ease: "power3.out" }, 0);
      }
      if (parallax) {
        gsap.fromTo(img, { yPercent: -6 }, {
          yPercent: 6, ease: "none",
          scrollTrigger: { trigger: box.current, start: "top bottom", end: "bottom top", scrub: true },
        });
      }
    });
    return () => mm.revert();
  }, { scope: box });

  const enter = contextSafe(() => {
    if (!ripple) return;
    gsap.to(state.current, { scale: 26, freq: 0.016, duration: 0.6, ease: "power2.out", onUpdate: apply });
  });
  const leave = contextSafe(() => {
    if (!ripple) return;
    gsap.to(state.current, { scale: 0, freq: 0.01, duration: 0.9, ease: "power3.out", onUpdate: apply });
  });

  return (
    <div
      ref={box}
      className={`relative overflow-hidden ${className}`}
      onMouseEnter={enter}
      onMouseLeave={leave}
    >
      <svg className="absolute h-0 w-0" aria-hidden="true" focusable="false">
        <filter id={`lq-${id}`} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence ref={turb} type="fractalNoise" baseFrequency="0.012 0.019" numOctaves="2" seed="3" result="n" />
          <feDisplacementMap ref={disp} in="SourceGraphic" in2="n" scale="0" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      <img
        src={src}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className={`h-full w-full object-cover will-change-transform ${parallax ? "scale-[1.14]" : ""} ${imgClassName}`}
      />
    </div>
  );
}
