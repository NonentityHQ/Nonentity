"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const OFFSET = 84; /* sticky navbar */

/* Smoothly scroll to a section id (or the very top) using Lenis when it is running, native smooth-scroll otherwise. */
export function scrollToId(id) {
  const el = id ? document.getElementById(id) : null;
  if (id && !el) return false;
  const top = el ? Math.max(0, el.getBoundingClientRect().top + window.scrollY - OFFSET) : 0;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (window.__lenis && !reduce) window.__lenis.scrollTo(top, { duration: 1.4, easing: (t) => 1 - Math.pow(1 - t, 4) });
  else window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
  return true;
}

/* <Link> that never fights the smooth scroller: links to "/" or "/#section" while already on the home page
   are handled here (Next.js would call window.scrollTo itself, which Lenis then undoes → page "sticks"). */
export default function Anchor({ href, onClick, children, ...rest }) {
  const pathname = usePathname();
  const handle = (e) => {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    if (pathname !== "/" || !(href === "/" || href.startsWith("/#"))) return;
    const id = href.split("#")[1] || null;
    if (scrollToId(id)) {
      e.preventDefault();
      history.pushState(null, "", id ? `#${id}` : "/");
    }
  };
  return <Link href={href} onClick={handle} {...rest}>{children}</Link>;
}
