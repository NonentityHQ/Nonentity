"use client";
import { Fragment, useEffect, useRef } from "react";
import { motion, useMotionValue, useTransform, useInView, animate, useReducedMotion } from "framer-motion";

/* one easing curve for the whole site = consistent, calm feel */
export const E = [0.22, 0.68, 0.18, 1];

/* ---------- section wrapper: no transform / opacity on the section itself, so anchor links always land exactly ---------- */
export function Section({ id, className = "", children, ...rest }) {
  return <section id={id} className={`sec wrap ${className}`} {...rest}>{children}</section>;
}

/* ---------- masked word-by-word heading reveal (real spaces stay in the DOM for crawlers / screen readers) ---------- */
export function Words({ text, delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const words = text.split(" ");
  return (
    <span ref={ref}>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="wmask">
            <motion.span className="wmask-in" initial={{ y: "108%" }} animate={inView ? { y: 0 } : undefined}
              transition={{ duration: 0.8, delay: delay + i * 0.05, ease: E }}>{w}</motion.span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </span>
  );
}

/* ---------- counters: animate a motion value (no React re-render per frame); the real number stays in the DOM ---------- */
export function Count({ to, suffix = "" }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const mv = useMotionValue(0);
  const text = useTransform(mv, (v) => Math.round(v).toLocaleString("en-US") + suffix);
  useEffect(() => {
    if (!inView) return;
    if (reduce) { mv.set(to); return; }
    const c = animate(mv, to, { duration: 1.6, ease: E });
    return () => c.stop();
  }, [inView, to, reduce, mv]);
  return (
    <>
      <span className="sr-only">{to.toLocaleString("en-US")}{suffix}</span>
      <motion.span ref={ref} aria-hidden="true">{text}</motion.span>
    </>
  );
}

/* animates every number inside a string: "20,000+", "4.8/5", "50–150", "99.9%" */
export function CountText({ s }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true });
  const t = useMotionValue(0);
  const text = useTransform(t, (v) =>
    s.split(/(\d[\d,]*\.?\d*)/).map((p) => {
      if (!/^\d/.test(p)) return p;
      const dec = (p.split(".")[1] || "").length;
      return (parseFloat(p.replace(/,/g, "")) * v).toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec });
    }).join(""));
  useEffect(() => {
    if (!inView) return;
    if (reduce) { t.set(1); return; }
    const c = animate(t, 1, { duration: 1.4, ease: E });
    return () => c.stop();
  }, [inView, reduce, t]);
  return (
    <span style={{ fontVariantNumeric: "tabular-nums" }}>
      <span className="sr-only">{s}</span>
      <motion.span ref={ref} aria-hidden="true">{text}</motion.span>
    </span>
  );
}

/* eyebrow + heading + text block used at the start of every section */
export const Side = ({ label, title, text, children, id }) => (
  <div className="side">
    <div className="eyebrow" data-r>{label}</div>
    {title && <h2 className="serif" id={id}><Words text={title} /></h2>}
    {text && <p data-r>{text}</p>}
    {children}
  </div>
);
