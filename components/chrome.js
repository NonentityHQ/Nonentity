"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { flushSync } from "react-dom";
import {
  motion, AnimatePresence, MotionConfig, useScroll, useSpring, useMotionValueEvent,
} from "framer-motion";
import Lenis from "lenis";
import { Moon, Sun, Menu, X, ArrowUp, ArrowUpRight, Github, Linkedin, Instagram, Youtube, Mail } from "lucide-react";
import { ThemeCtx, ReadyCtx, useTheme } from "./ctx";
import { Magnetic, E } from "./ui";
import Anchor, { scrollToId } from "./Anchor";
import { NAV, SERVICES } from "../lib/data";
import { SITE, PRODUCT_SITES } from "../lib/site";

/* =====================================================================
   THEME  — persisted, follows the system by default, and switches with a
   circular reveal that grows out of the toggle button (View Transitions API).
   Browsers without it get a soft cross-fade of colours instead.
   ===================================================================== */
export function Providers({ children }) {
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    /* the inline <head> script already applied the right theme before first paint; just mirror it into state */
    setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
  }, []);

  const toggle = useCallback((e) => {
    const next = theme === "dark" ? "light" : "dark";
    const root = document.documentElement;
    const apply = () => {
      root.dataset.theme = next;
      root.style.colorScheme = next;
      setTheme(next);
      try { localStorage.setItem("theme", next); } catch {}
    };
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return apply();

    if (typeof document.startViewTransition !== "function") {
      root.classList.add("theme-fade"); apply();
      setTimeout(() => root.classList.remove("theme-fade"), 700);
      return;
    }
    const r = e?.currentTarget?.getBoundingClientRect?.();
    const x = r ? r.left + r.width / 2 : window.innerWidth - 40;
    const y = r ? r.top + r.height / 2 : 40;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    root.classList.add("vt-theme");
    const t = document.startViewTransition(() => flushSync(apply));
    t.ready.then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 780, easing: "cubic-bezier(.65,0,.2,1)", pseudoElement: "::view-transition-new(root)" },
      );
    }).catch(() => {});
    t.finished.finally(() => root.classList.remove("vt-theme"));
  }, [theme]);

  return (
    <ThemeCtx.Provider value={{ theme, toggle }}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </ThemeCtx.Provider>
  );
}

/* =====================================================================
   SMOOTH SCROLL (desktop only; phones keep native momentum scrolling)
   ===================================================================== */
function Smooth() {
  const pathname = usePathname();
  /* new page => start at the top, instantly (Next.js scrolls natively, Lenis must follow) */
  useEffect(() => { if (!window.location.hash) window.__lenis?.scrollTo(0, { immediate: true }); }, [pathname]);
  useEffect(() => {
    if (window.matchMedia("(hover: none), (max-width: 900px), (prefers-reduced-motion: reduce)").matches) return;
    const l = new Lenis({ lerp: 0.09, anchors: true });
    window.__lenis = l;
    let id;
    const raf = (t) => { l.raf(t); id = requestAnimationFrame(raf); };
    id = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(id); l.destroy(); window.__lenis = null; };
  }, []);
  return null;
}

/* short brand intro — once per browser session, never for returning visitors / reduced motion */
function Preloader({ onDone }) {
  useEffect(() => { const t = setTimeout(onDone, 1050); return () => clearTimeout(t); }, [onDone]);
  return (
    <motion.div className="pre" role="presentation" initial={{ y: 0 }} exit={{ y: "-104%" }} transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}>
      <motion.div className="pre-logo" initial={{ scale: 0.6, opacity: 0, rotate: -8 }} animate={{ scale: 1, opacity: 1, rotate: 0 }} transition={{ duration: 0.7, ease: E }}>N</motion.div>
      <div className="pre-bar"><motion.i initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.95, ease: [0.65, 0.05, 0.2, 1] }} /></div>
    </motion.div>
  );
}

export function Shell({ children }) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [ready, setReady] = useState(!isHome);
  const first = useRef(true);
  const done = useCallback(() => { try { sessionStorage.setItem("pre", "1"); } catch {} setReady(true); }, []);
  useEffect(() => {
    if (isHome && document.documentElement.classList.contains("pre-seen")) setReady(true);
    first.current = false;
  }, [isHome]);
  const { scrollYProgress } = useScroll();
  const sx = useSpring(scrollYProgress, { stiffness: 120, damping: 26, restDelta: 0.001 });

  return (
    <ReadyCtx.Provider value={ready}>
      <a className="skip" href="#main">Skip to content</a>
      <Smooth />
      <AnimatePresence>{isHome && !ready && <Preloader onDone={done} />}</AnimatePresence>
      <motion.div className="progress" style={{ scaleX: sx }} aria-hidden="true" />
      <Navbar ready={ready} />
      <main id="main">
        <motion.div key={pathname} initial={first.current ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: E }}>
          {children}
        </motion.div>
      </main>
      <Footer />
      <ToTop />
    </ReadyCtx.Provider>
  );
}

function ToTop() {
  const [show, setShow] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (v) => setShow(v > 700));
  return (
    <AnimatePresence>
      {show && (
        <motion.button className="totop" aria-label="Back to top" onClick={() => scrollToId(null)}
          initial={{ opacity: 0, y: 16, scale: 0.8 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 16, scale: 0.8 }}
          whileHover={{ y: -3 }} whileTap={{ scale: 0.92 }} transition={{ duration: 0.3, ease: E }}>
          <ArrowUp size={16} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

/* =====================================================================
   NAVBAR — scroll-spy with a sliding indicator, compacts on scroll
   ===================================================================== */
const SPY = NAV.map((n) => n[2]).filter(Boolean);

function useSpy(enabled) {
  const [active, setActive] = useState("home");
  useEffect(() => {
    if (!enabled) return;
    const els = SPY.map((id) => document.getElementById(id)).filter(Boolean);
    const inView = new Set();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => (en.isIntersecting ? inView.add(en.target.id) : inView.delete(en.target.id)));
      const cur = SPY.filter((id) => inView.has(id)).pop();
      if (cur) setActive(cur);
    }, { rootMargin: "-90px 0px -65% 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [enabled]);
  return active;
}

export function Navbar({ ready }) {
  const { theme, toggle } = useTheme();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const spy = useSpy(pathname === "/");
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 24));

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    if (!open) return;
    const k = (e) => e.key === "Escape" && setOpen(false);
    const r = () => window.innerWidth > 980 && setOpen(false);
    window.addEventListener("keydown", k); window.addEventListener("resize", r);
    return () => { window.removeEventListener("keydown", k); window.removeEventListener("resize", r); };
  }, [open]);

  const isOn = ([, href, sec]) => {
    if (href === "/blog") return pathname.startsWith("/blog");
    if (sec === "work" && pathname.startsWith("/work")) return true;
    return pathname === "/" && sec === spy;
  };

  return (
    <motion.header className={`nav ${scrolled ? "scrolled" : ""}`} initial={{ y: -80 }} animate={{ y: ready ? 0 : -80 }} transition={{ duration: 0.8, ease: E }}>
      <div className="wrap in">
        <Anchor href="/" className="logo" aria-label="Nonentity — home"><b>N</b>Nonentity</Anchor>
        <nav className="links" aria-label="Primary">
          {NAV.map((n) => (
            <Anchor key={n[0]} href={n[1]} className={isOn(n) ? "on" : ""} aria-current={isOn(n) ? "page" : undefined}>
              {n[0]}
              {isOn(n) && <motion.i layoutId="nav-ind" className="ind" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
            </Anchor>
          ))}
        </nav>
        <div className="nav-r">
          <button className="icon-btn theme-btn" aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`} onClick={toggle}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={theme} style={{ display: "grid" }} initial={{ rotate: -80, scale: 0.4, opacity: 0 }} animate={{ rotate: 0, scale: 1, opacity: 1 }} exit={{ rotate: 80, scale: 0.4, opacity: 0 }} transition={{ duration: 0.28, ease: E }}>
                {theme === "dark" ? <Moon size={15} /> : <Sun size={15} />}
              </motion.span>
            </AnimatePresence>
          </button>
          <Magnetic><Anchor href="/#contact" className="btn p">Start a Project <ArrowUpRight size={14} /></Anchor></Magnetic>
          <button className="icon-btn burger" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mnav" onClick={() => setOpen(!open)}>
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav id="mnav" className="mnav" aria-label="Mobile" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.35, ease: E }}>
            <div className="mnav-in">
              {NAV.map((n, i) => (
                <motion.div key={n[0]} initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 + i * 0.045, duration: 0.4, ease: E }}>
                  <Anchor href={n[1]} className={isOn(n) ? "on" : ""} onClick={() => setOpen(false)}>{n[0]}</Anchor>
                </motion.div>
              ))}
              <Anchor href="/#contact" className="btn p" onClick={() => setOpen(false)}>Start a Project <ArrowUpRight size={14} /></Anchor>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

/* =====================================================================
   FOOTER — real links only (no dead "#" anchors); product sites are plain https links
   ===================================================================== */
const SOCIAL_ICONS = { github: Github, linkedin: Linkedin, youtube: Youtube, instagram: Instagram };

export function Footer() {
  const socials = Object.entries(SITE.socials).filter(([, v]) => v);
  return (
    <footer>
      <div className="wrap">
        <div className="fgrid">
          <div>
            <Anchor href="/" className="logo"><b>N</b>Nonentity</Anchor>
            <p className="fabout">Independent software studio for SaaS, AI and automation — built in Khandwa, Madhya Pradesh, India.</p>
            <address className="faddr"><a href={`mailto:${SITE.email}`}><Mail size={13} /> {SITE.email}</a></address>
            {socials.length > 0 && (
              <div className="soc">
                {socials.map(([k, v]) => { const I = SOCIAL_ICONS[k]; return I ? <a key={k} href={v} target="_blank" rel="noopener noreferrer me" aria-label={k}><I size={16} /></a> : null; })}
              </div>
            )}
          </div>
          <div>
            <h2 className="fh">Services</h2>
            {SERVICES.slice(0, 5).map(([, t]) => <Anchor href="/#services" key={t}>{t}</Anchor>)}
          </div>
          <div>
            <h2 className="fh">Company</h2>
            <Anchor href="/#about">About</Anchor><Anchor href="/#team">Team</Anchor><Anchor href="/#work">Work</Anchor><Link href="/blog">Blog</Link><Anchor href="/#faq">FAQ</Anchor>
          </div>
          <div>
            <h2 className="fh">Our products</h2>
            {PRODUCT_SITES.map((p) => <a key={p.host} href={p.url} target="_blank" rel="noopener">{p.name}<small>{p.host}</small></a>)}
          </div>
          <div>
            <h2 className="fh">Resources</h2>
            <Anchor href="/#contact">Contact</Anchor><Link href="/work">All projects</Link><a href="/feed.xml">RSS feed</a><a href="/sitemap.xml">Sitemap</a><a href="/llms.txt">llms.txt</a>
          </div>
        </div>
        <div className="water" aria-hidden="true">Nonentity</div>
        <div className="copy"><span>© {new Date().getFullYear()} Nonentity. All rights reserved.</span><span>Built with care in Khandwa, India</span></div>
      </div>
    </footer>
  );
}
