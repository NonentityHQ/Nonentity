"use client";
import { Fragment, useEffect, useRef, useSyncExternalStore } from "react";
import {
  motion, useMotionValue, useSpring, useTransform, useInView, animate, useMotionTemplate, useReducedMotion,
} from "framer-motion";

/* ---------- lightweight mode ----------
   phones / touch / reduced-motion: no 3D tilt, no springs. One shared media query for the whole app
   (useSyncExternalStore => no hydration mismatch and no remounting when the value flips). */
const Q = "(max-width: 900px), (hover: none), (prefers-reduced-motion: reduce)";
let mql;
const getMql = () => (mql ||= window.matchMedia(Q));
const subscribe = (cb) => { const m = getMql(); m.addEventListener("change", cb); return () => m.removeEventListener("change", cb); };
export const useLite = () => useSyncExternalStore(subscribe, () => getMql().matches, () => false);

export const E = [0.22, 0.68, 0.18, 1]; /* one easing curve for the whole site = consistent, premium feel */

export const rv = (lite, from, i = 0) => ({
  initial: lite ? { opacity: 0, y: 24 } : from,
  whileInView: { opacity: 1, x: 0, y: 0, rotateX: 0, rotateY: 0, scale: 1 },
  viewport: { once: true, margin: "-40px" },
  transition: { duration: lite ? 0.55 : 0.9, delay: Math.min(i, 6) * (lite ? 0.05 : 0.08), ease: E },
  style: lite ? undefined : { transformPerspective: 1000 },
});

/* ---------- 3D tilt card with mouse-following glare ---------- */
export function Tilt({ children, className = "", max = 10, glare = true, ...rest }) {
  const lite = useLite();
  const x = useMotionValue(0), y = useMotionValue(0);
  const px = useMotionValue(-300), py = useMotionValue(-300);
  const cfg = { stiffness: 170, damping: 20, mass: 0.6 };
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [max, -max]), cfg);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-max, max]), cfg);
  const bg = useMotionTemplate`radial-gradient(240px circle at ${px}px ${py}px, rgba(255,200,170,.13), transparent 65%)`;
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width - 0.5);
    y.set((e.clientY - r.top) / r.height - 0.5);
    px.set(e.clientX - r.left); py.set(e.clientY - r.top);
  };
  const leave = () => { x.set(0); y.set(0); };
  const fx = lite ? {} : { style: { rotateX, rotateY, transformPerspective: 900 }, onMouseMove: move, onMouseLeave: leave, whileHover: { scale: 1.025 }, transition: { type: "spring", stiffness: 260, damping: 24 } };
  return (
    <motion.div className={`tilt ${className}`} {...fx} {...rest}>
      {children}
      {glare && !lite && <motion.span className="glare" style={{ background: bg }} />}
    </motion.div>
  );
}

/* ---------- magnetic hover ---------- */
export function Magnetic({ children, s = 0.3 }) {
  const lite = useLite();
  const x = useMotionValue(0), y = useMotionValue(0);
  const cfg = { stiffness: 200, damping: 16, mass: 0.5 };
  const sx = useSpring(x, cfg), sy = useSpring(y, cfg);
  const fx = lite ? {} : {
    style: { x: sx, y: sy },
    onMouseMove: (e) => { const r = e.currentTarget.getBoundingClientRect(); x.set((e.clientX - r.left - r.width / 2) * s); y.set((e.clientY - r.top - r.height / 2) * s); },
    onMouseLeave: () => { x.set(0); y.set(0); },
  };
  return <motion.span className="mag" {...fx}>{children}</motion.span>;
}

/* ---------- section entrance: calm fade only (children rise individually). No transform on the section itself, so anchor/nav scrolling lands exactly ---------- */
export function Section({ id, className = "", children, ...rest }) {
  return (
    <motion.section id={id} className={`sec wrap row ${className}`} {...rest}
      initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.9, ease: E }}>
      {children}
    </motion.section>
  );
}

/* ---------- masked word-by-word reveal (keeps real spaces between words so crawlers read "Products we’ve built.") ---------- */
export function Words({ text, delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -8% 0px" });
  const words = text.split(" ");
  return (
    <span ref={ref}>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="wmask">
            <motion.span className="wmask-in" initial={{ y: "112%", rotate: 3 }} animate={inView ? { y: 0, rotate: 0 } : undefined}
              transition={{ duration: 0.85, delay: delay + i * 0.06, ease: E }}>{w}</motion.span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </span>
  );
}

/* ---------- counters: animate a motion value (no React re-render per frame); real number stays in the DOM for crawlers/screen readers ---------- */
export function Count({ to, suffix = "" }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const mv = useMotionValue(0);
  const text = useTransform(mv, (v) => Math.round(v).toLocaleString("en-US") + suffix);
  useEffect(() => {
    if (!inView) return;
    if (reduce) { mv.set(to); return; }
    const c = animate(mv, to, { duration: 2.2, ease: E });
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
    const c = animate(t, 1, { duration: 1.6, ease: E });
    return () => c.stop();
  }, [inView, reduce, t]);
  return (
    <span style={{ fontVariantNumeric: "tabular-nums" }}>
      <span className="sr-only">{s}</span>
      <motion.span ref={ref} aria-hidden="true">{text}</motion.span>
    </span>
  );
}

export const Side = ({ label, title, text, children, id }) => (
  <div className="side">
    <div className="eyebrow">{label}</div>
    {title && <h2 className="serif" id={id}><Words text={title} /></h2>}
    {text && <p>{text}</p>}
    {children}
  </div>
);
