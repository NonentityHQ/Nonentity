"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, MotionConfig, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X, ArrowUp, ArrowUpRight, Mail, Github, Linkedin, Youtube, Instagram } from "lucide-react";
import Link from "next/link";
import { E } from "./ui";
import { Reveal } from "./motion";
import Anchor, { scrollToId } from "./Anchor";
import { NAV, SERVICE_PAGES } from "../lib/data";
import { SITE, PRODUCT_SITES } from "../lib/site";

export function Providers({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export function Shell({ children }) {
  const pathname = usePathname();
  const first = useRef(true);
  useEffect(() => { first.current = false; }, []);
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Navbar />
      <main id="main">
        {/* inner pages fade in; the very first load is never delayed */}
        <motion.div key={pathname} initial={first.current ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4, ease: E }}>
          {children}
        </motion.div>
      </main>
      <Footer />
      <ToTop />
      <Reveal />
    </>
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
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }} transition={{ duration: 0.25, ease: E }}>
          <ArrowUp size={16} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

/* =====================================================================
   NAVBAR — scroll-spy with a sliding indicator
   ===================================================================== */
const SPY = NAV.map((n) => n[2]).filter(Boolean);

function useSpy(enabled) {
  const [active, setActive] = useState(null);
  useEffect(() => {
    if (!enabled) return;
    const els = SPY.map((id) => document.getElementById(id)).filter(Boolean);
    const inView = new Set();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => (en.isIntersecting ? inView.add(en.target.id) : inView.delete(en.target.id)));
      const cur = SPY.filter((id) => inView.has(id)).pop();
      setActive(cur || null);
    }, { rootMargin: "-90px 0px -60% 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [enabled]);
  return active;
}

export function Navbar() {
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
    <motion.header className={`nav ${scrolled ? "scrolled" : ""}`} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: E }}>
      <div className="wrap in">
        <Anchor href="/" className="logo" aria-label="Nonentity — home"><b>N</b><span>onentity</span></Anchor>
        <nav className="links" aria-label="Primary">
          {NAV.map((n) => (
            <Anchor key={n[0]} href={n[1]} className={isOn(n) ? "on" : ""} aria-current={isOn(n) ? "page" : undefined}>
              {n[0]}
              {isOn(n) && <motion.i layoutId="nav-ind" className="ind" transition={{ type: "spring", stiffness: 420, damping: 38 }} />}
            </Anchor>
          ))}
        </nav>
        <div className="nav-r">
          <Anchor href="/#contact" className="btn p">Start a Project <ArrowUpRight size={14} /></Anchor>
          <button className="icon-btn burger" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mnav" onClick={() => setOpen(!open)}>
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav id="mnav" className="mnav" aria-label="Mobile" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.3, ease: E }}>
            <div className="mnav-in">
              {NAV.map((n, i) => (
                <motion.div key={n[0]} initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 + i * 0.04, duration: 0.35, ease: E }}>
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
   FOOTER
   ===================================================================== */
const SOCIAL_ICONS = { github: Github, linkedin: Linkedin, youtube: Youtube, instagram: Instagram };

export function Footer() {
  const socials = Object.entries(SITE.socials).filter(([, v]) => v);
  return (
    <footer>
      <div className="wrap">
        <div className="fgrid">
          <div>
            <Anchor href="/" className="logo" aria-label="Nonentity — home"><b>N</b><span>onentity</span></Anchor>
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
            {SERVICE_PAGES.slice(0, 5).map((s) => <Link href={`/services/${s.slug}`} key={s.slug}>{s.n}</Link>)}
          </div>
          <div>
            <h2 className="fh">Company</h2>
            <Anchor href="/#approach">Approach</Anchor><Anchor href="/#team">Team</Anchor><Anchor href="/#work">Work</Anchor><Link href="/blog">Blog</Link><Anchor href="/#faq">FAQ</Anchor>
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
