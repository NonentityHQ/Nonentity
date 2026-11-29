"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const OFFSET = 84; /* sticky navbar */

/* Scroll to a section id (or the very top) with the browser's native smooth scrolling. */
export function scrollToId(id) {
  const el = id ? document.getElementById(id) : null;
  if (id && !el) return false;
  const top = el ? Math.max(0, el.getBoundingClientRect().top + window.scrollY - OFFSET) : 0;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
  return true;
}

/* <Link> that smooth-scrolls to "/" or "/#section" when we are already on the home page; otherwise normal navigation. */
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
