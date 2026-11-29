"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

/* Is the animated layer on? (set before first paint by the inline script in layout.js; never set for prefers-reduced-motion) */
export const animOn = () => typeof document !== "undefined" && document.documentElement.classList.contains("anim");

/* If anything in the animation layer ever fails, drop the class so nothing stays hidden. */
export const failSafe = () => document.documentElement.classList.remove("anim");

/* ======================================================================
   Global scroll reveal.
   Every element marked  data-r  fades up once when it scrolls into view.
   Siblings that enter together are staggered, so a row of cards lands as
   one calm sequence instead of every card doing its own thing.
   ====================================================================== */
export function Reveal() {
  const pathname = usePathname();
  useEffect(() => {
    if (!animOn()) return;
    let ctx;
    try {
      ctx = gsap.context(() => {
        const els = gsap.utils.toArray("[data-r]");
        if (!els.length) return;
        const wide = window.innerWidth > 900;
        gsap.set(els, { y: 26, x: (i, el) => (wide ? parseFloat(el.dataset.rx || 0) : 0) });
        ScrollTrigger.batch(els, {
          start: "top 90%",
          once: true,
          batchMax: 6,
          interval: 0.08,
          onEnter: (batch) =>
            gsap.to(batch, { opacity: 1, x: 0, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.09, overwrite: "auto", clearProps: "transform" }),
        });
      });
    } catch (e) { failSafe(); }
    /* images / fonts change layout height: recompute trigger positions once things settle */
    const t = setTimeout(() => ScrollTrigger.refresh(), 500);
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    return () => { clearTimeout(t); window.removeEventListener("load", onLoad); ctx?.revert(); };
  }, [pathname]);
  return null;
}

export { gsap, ScrollTrigger };
