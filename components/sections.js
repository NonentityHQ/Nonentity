"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight, ArrowRight, ChevronLeft, ChevronRight, Github, Linkedin,
  Quote, X, Check, MoreHorizontal, Plus,
} from "lucide-react";
import { Section, Words, Count, CountText, Side, E } from "./ui";
import { gsap, animOn, failSafe } from "./motion";
import Anchor from "./Anchor";
import { STATS, PROJECTS, HOME_SERVICES, STEPS, TEAM, TECH, HOME_TECH, REVIEWS, FAQ } from "../lib/data";
import { POSTS } from "../lib/posts";
import { SITE } from "../lib/site";

/* ======================================================================
   HERO
   One orchestrated entrance (GSAP timeline): label → headline lines rise
   out of a mask → copy + buttons → the three product screens settle in.
   After that the screens drift very slightly and follow the pointer.
   ====================================================================== */
export function Hero() {
  const root = useRef(null);

  useEffect(() => {
    if (!animOn()) return;
    const el = root.current;
    let ctx, mm;
    try {
      ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.fromTo("[data-hero=eyebrow]", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.7 }, 0.05)
          .fromTo(".hl .mask > span", { yPercent: 110 }, { yPercent: 0, duration: 1.05, stagger: 0.12 }, 0.12)
          .fromTo("[data-hero=fade]", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.12 }, 0.65)
          .fromTo(".orbit-line", { opacity: 0 }, { opacity: 1, duration: 1.4 }, 0.3)
          .fromTo(".dev-a", { opacity: 0, y: 44 }, { opacity: 1, y: 0, duration: 1.25, stagger: 0.14 }, 0.35);

        /* very slow idle drift, started after the entrance */
        gsap.utils.toArray(".dev-a", el).forEach((d, i) => {
          gsap.to(d, { y: i % 2 ? -7 : 7, duration: 3.4 + i * 0.6, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 2.2 + i * 0.25 });
        });
      }, el);

      /* pointer parallax – desktop with a real pointer only */
      mm = gsap.matchMedia();
      mm.add("(hover: hover) and (min-width: 901px)", () => {
        const layers = gsap.utils.toArray(".dev", el).map((d) => ({
          d: parseFloat(d.dataset.depth || "1"),
          x: gsap.quickTo(d, "x", { duration: 0.9, ease: "power3.out" }),
          y: gsap.quickTo(d, "y", { duration: 0.9, ease: "power3.out" }),
        }));
        const move = (e) => {
          const r = el.getBoundingClientRect();
          const nx = (e.clientX - r.left) / r.width - 0.5, ny = (e.clientY - r.top) / r.height - 0.5;
          layers.forEach((l) => { l.x(-nx * 16 * l.d); l.y(-ny * 10 * l.d); });
        };
        const leave = () => layers.forEach((l) => { l.x(0); l.y(0); });
        el.addEventListener("mousemove", move);
        el.addEventListener("mouseleave", leave);
        return () => { el.removeEventListener("mousemove", move); el.removeEventListener("mouseleave", leave); };
      });
    } catch (e) { failSafe(); }
    return () => { mm?.revert(); ctx?.revert(); };
  }, []);

  return (
    <div className="hero-wrap" id="home" ref={root}>
      <div className="wrap hero">
        <div className="hero-copy">
          <p className="eyebrow" data-hero="eyebrow">Independent software studio</p>
          <h1 className="serif hl">
            <span className="mask"><span>Software that{" "}</span></span>
            <span className="mask"><span>survives contact{" "}</span></span>
            <span className="mask"><span>with <em>reality.</em></span></span>
          </h1>
          <p className="lead" data-hero="fade">
            We design and build SaaS products, AI systems and automation for organizations that need reliable technology, not demos.
          </p>
          <div className="cta-row" data-hero="fade">
            <Anchor className="btn p" href="/#contact">Start a Project <ArrowUpRight size={14} /></Anchor>
            <Anchor className="btn o" href="/#work">See Our Work</Anchor>
          </div>
        </div>

        <div className="stage" aria-hidden="true">
          <svg className="orbit-line" viewBox="0 0 600 500" fill="none">
            <ellipse cx="300" cy="262" rx="292" ry="128" transform="rotate(-24 300 262)" stroke="rgba(217,121,95,.38)" strokeWidth="1" />
          </svg>
          <div className="dev d2" data-depth="0.6"><div className="dev-a"><div className="dev-in sheet">
            <img src="/projects/empirical-hero.webp" alt="" width="1000" height="560" decoding="async" />
          </div></div></div>
          <div className="dev d1" data-depth="1"><div className="dev-a"><div className="dev-in sheet">
            <img src="/projects/persona-hero.webp" alt="" width="1000" height="560" decoding="async" />
          </div></div></div>
          <div className="dev d3" data-depth="1.5"><div className="dev-a"><div className="dev-in tablet">
            <img src="/projects/campusinit-hero.webp" alt="" width="1600" height="859" fetchPriority="high" decoding="async" />
          </div></div></div>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------- STATS */
export function Stats() {
  return (
    <div className="wrap">
      <div className="stats" role="list" aria-label="Nonentity in numbers">
        {STATS.map(([Icon, n, s, l]) => (
          <div className="stat" role="listitem" key={l} data-r>
            <Icon size={34} strokeWidth={1.3} aria-hidden="true" />
            <div><b><Count to={n} suffix={s} /></b><span>{l}</span></div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- WORK */
function Mock({ g }) {
  return <div className="mock" style={{ background: g }}><i /><i /><i /><div className="g"><u /><u /><u /></div></div>;
}

function Modal({ p, onClose }) {
  const closeRef = useRef(null);
  const boxRef = useRef(null);
  useEffect(() => {
    const prev = document.activeElement;
    const k = (e) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab" || !boxRef.current) return; /* simple focus trap */
      const f = boxRef.current.querySelectorAll("a[href],button:not([disabled])");
      if (!f.length) return;
      const a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    };
    window.addEventListener("keydown", k);
    const sw = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden"; document.body.style.paddingRight = sw ? `${sw}px` : "";
    closeRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", k);
      document.body.style.overflow = ""; document.body.style.paddingRight = "";
      prev?.focus?.();
    };
  }, [onClose]);
  const list = { show: { transition: { staggerChildren: 0.05, delayChildren: 0.15 } } };
  const item = { hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: E } } };
  return (
    <motion.div className="modal-bg" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} onClick={onClose}>
      <motion.div ref={boxRef} className="modal" role="dialog" aria-modal="true" aria-label={`${p.n} case study`} onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, y: 28, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.985 }} transition={{ duration: 0.4, ease: E }}>
        <button ref={closeRef} className="m-x" onClick={onClose} aria-label="Close"><X size={16} /></button>
        <motion.div className="m-info" variants={list} initial="hidden" animate="show">
          <motion.p variants={item} className="eyebrow">Case study</motion.p>
          <motion.h3 variants={item} className="serif">{p.n}</motion.h3>
          <motion.em variants={item} className="m-tag serif">{p.tag}</motion.em>
          <motion.p variants={item} className="m-about">{p.about}</motion.p>
          <motion.div variants={item} className="m-stats">{p.stats.map(([a, b]) => <div key={b}><b><CountText s={a} /></b><span>{b}</span></div>)}</motion.div>
          <motion.ul variants={item}>{p.pts.map((x) => <li key={x}><Check size={14} />{x}</li>)}</motion.ul>
          <motion.div variants={item} className="tags">{p.t.map((t) => <span className="tag" key={t}>{t}</span>)}</motion.div>
          <motion.div variants={item} className="m-cta">
            <a className="btn p" href={p.url} target="_blank" rel="noopener">Visit {p.host} <ArrowUpRight size={14} /></a>
            <Link className="btn o" href={`/work/${p.id}`} onClick={onClose}>Full case study</Link>
          </motion.div>
        </motion.div>
        <div className="m-shot">
          {p.full
            ? <img src={p.full} alt={`${p.n} website full-page preview`} width={p.size.full[0]} height={p.size.full[1]} decoding="async" />
            : <Mock g={p.g} />}
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Work() {
  const [sel, setSel] = useState(null);
  const shown = PROJECTS.slice(0, 3);
  return (
    <>
      <Section id="work" className="row">
        <Side label="Our Work" title="Products we’ve built." text="Real-world software for education, learning and operations — from zero to scale.">
          <Link className="btn o" href="/work" data-r>View All Projects <ArrowUpRight size={13} /></Link>
        </Side>
        <ul className="cards3">
          {shown.map((p) => (
            <li key={p.id} data-r>
              <div className="card proj" onClick={() => setSel(p)}>
                <button className="thumb" onClick={(e) => { e.stopPropagation(); setSel(p); }} aria-label={`Open ${p.n} case study preview`}>
                  {p.thumb
                    ? <img src={p.thumb} alt={`${p.n} — ${p.d}`} width={p.size.thumb[0]} height={p.size.thumb[1]} loading="lazy" decoding="async" />
                    : <Mock g={p.g} />}
                </button>
                <h3><b style={{ color: p.c }} aria-hidden="true">{p.n[0]}</b><Link href={`/work/${p.id}`} onClick={(e) => e.stopPropagation()}>{p.n}</Link></h3>
                <p>{p.d}</p>
                <div className="tags">{p.t.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
              </div>
            </li>
          ))}
        </ul>
      </Section>
      <AnimatePresence>{sel && <Modal p={sel} onClose={() => setSel(null)} />}</AnimatePresence>
    </>
  );
}

/* ------------------------------------------------------------ SERVICES */
export function Services() {
  return (
    <Section id="services" className="row">
      <Side label="Our Services" title="What we do." text="End-to-end product engineering, from idea to scale — across software, AI and automation." />
      <ul className="svc">
        {HOME_SERVICES.map(([Icon, t, d, slug]) => (
          <li key={slug} data-r>
            <Link href={`/services/${slug}`} className="card svc-card">
              <Icon className="ic" size={30} strokeWidth={1.3} aria-hidden="true" />
              <div><h3>{t}</h3><p>{d}</p></div>
              <ArrowRight className="go" size={16} aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* ------------------------------------------------------------ APPROACH
   The only sequence on the page: when the row scrolls into view the four
   steps appear one after another and the connector lines draw between them. */
export function Approach() {
  const ol = useRef(null);
  useEffect(() => {
    if (!animOn()) return;
    let ctx;
    try {
      ctx = gsap.context(() => {
        const steps = gsap.utils.toArray(".step");
        const conns = gsap.utils.toArray(".conn");
        gsap.set(steps, { y: 18 });
        const tl = gsap.timeline({ scrollTrigger: { trigger: ol.current, start: "top 85%", once: true } });
        steps.forEach((s, i) => {
          tl.to(s, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out", clearProps: "transform" }, i * 0.38);
          if (conns[i]) tl.to(conns[i], { scaleX: 1, duration: 0.55, ease: "power2.inOut" }, i * 0.38 + 0.3);
        });
      }, ol);
    } catch (e) { failSafe(); }
    return () => ctx?.revert();
  }, []);
  return (
    <Section id="approach" className="row">
      <Side label="Our Approach" title="A simple, focused way to build." text="Four steps, each reducing risk — so an idea becomes a dependable product." />
      <ol className="steps" ref={ol}>
        {STEPS.map(([t, d], i) => (
          <li className="step" key={t}>
            <div className="step-h">
              <b aria-hidden="true">{String(i + 1).padStart(2, "0")}</b>
              {i < STEPS.length - 1 && <i className="conn" aria-hidden="true" />}
            </div>
            <h3>{t}</h3><p>{d}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

/* ---------------------------------------------------------------- TEAM */
export function Avatar({ src, name }) {
  const [ok, setOk] = useState(!!src);
  const ref = useRef(null);
  useEffect(() => { if (ref.current?.complete && ref.current.naturalWidth === 0) setOk(false); }, []);
  return <div className="fc-av">{ok ? <img ref={ref} src={src} alt={`${name}, co-founder of Nonentity`} width={640} height={640} loading="lazy" decoding="async" onError={() => setOk(false)} /> : <span>{name[0]}</span>}</div>;
}

export const Soc = ({ gh, li, name }) => (
  <div className="soc">
    {li && <a href={li} target="_blank" rel="noopener noreferrer me" aria-label={`${name} on LinkedIn`}><Linkedin size={15} /></a>}
    {gh && <a href={gh} target="_blank" rel="noopener noreferrer me" aria-label={`${name} on GitHub`}><Github size={15} /></a>}
  </div>
);

export function Team() {
  return (
    <Section id="team">
      <div className="sec-head">
        <div>
          <div className="eyebrow" data-r>The Team</div>
          <h2 className="serif"><Words text="The minds behind Nonentity." /></h2>
        </div>
        <p className="sec-note" data-r>A builder duo with a shared vision — to create products that solve real-world problems.</p>
      </div>
      <div className="fcards">
        {TEAM.map((f, i) => (
          <article key={f.n} className={`card fc ${i % 2 ? "rev" : ""}`} data-r data-rx={i % 2 ? 50 : -50}>
            <Avatar src={f.img} name={f.n} />
            <div className="fc-b">
              <small className="fc-role">{f.r}</small>
              <h3 className="serif"><Link href={`/team/${f.slug}`} className="fc-link">{f.n}</Link></h3>
              <p className="fc-d">{f.d}</p>
              <ul className="fc-ach">{f.ach.map(([Icon, t]) => <li key={t}><Icon size={15} aria-hidden="true" />{t}</li>)}</ul>
              <div className="tags">{f.t.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
              <div className="fc-foot">
                <Soc gh={f.gh} li={f.li} name={f.n} />
                <span className="fc-more">View full profile <ArrowUpRight size={13} aria-hidden="true" /></span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

/* ---------------------------------------------------------------- TECH */
export function Tech() {
  const [all, setAll] = useState(false);
  const items = HOME_TECH.map((n) => TECH.find((t) => t[1] === n)).filter(Boolean);
  const rest = TECH.filter((t) => !HOME_TECH.includes(t[1]));
  return (
    <Section id="tech">
      <div className="eyebrow" data-r>Our Tech Stack</div>
      <p className="sec-note left" data-r>Tools and technologies we use to build reliable, scalable products.</p>
      <h2 className="sr-only">Technology stack: Java, Spring Boot, React, Next.js, Python, PostgreSQL, AWS and more</h2>
      <ul className="tech">
        {items.map(([src, n, inv]) => (
          <li key={n} data-r>
            <div className="tk" title={n}>
              <img className={inv ? "inv" : ""} src={src} alt={`${n} logo`} width={36} height={36} loading="lazy" decoding="async" />
            </div>
          </li>
        ))}
        <li data-r>
          <button className={`tk tk-btn ${all ? "on" : ""}`} aria-expanded={all} aria-controls="tech-more" aria-label={all ? "Show fewer technologies" : "Show all technologies"} onClick={() => setAll(!all)}>
            <motion.span animate={{ rotate: all ? 90 : 0 }} transition={{ duration: 0.3, ease: E }}>{all ? <X /> : <MoreHorizontal />}</motion.span>
          </button>
        </li>
      </ul>
      <AnimatePresence initial={false}>
        {all && (
          <motion.div id="tech-more" className="tech-more" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.5, ease: E }}>
            <ul className="tech">
              {rest.map(([src, n, inv], i) => (
                <motion.li key={n} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 + i * 0.03, duration: 0.4, ease: E }}>
                  <div className="tk lbl">
                    <img className={inv ? "inv" : ""} src={src} alt={`${n} logo`} width={30} height={30} loading="lazy" decoding="async" />
                    <em>{n}</em>
                  </div>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}

/* ------------------------------------------------------------- REVIEWS */
export function Reviews() {
  const [i, setI] = useState(0);
  const r = REVIEWS[i];
  const go = (d) => setI((i + d + REVIEWS.length) % REVIEWS.length);
  return (
    <Section id="reviews" className="row">
      <Side label="What People Say" title="Feedback from our clients." />
      <figure className="tst" data-r>
        <div className="card quote">
          <Quote size={28} fill="currentColor" aria-hidden="true" />
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3, ease: E }}>
              <blockquote><p>“{r.q}”</p></blockquote>
              <figcaption className="who"><b aria-hidden="true">{r.n[0]}</b><div>{r.n}<span>{r.c}</span></div></figcaption>
            </motion.div>
          </AnimatePresence>
        </div>
        {REVIEWS.length > 1 && (
          <div className="arrows">
            <button className="arr" aria-label="Previous review" onClick={() => go(-1)}><ChevronLeft size={15} /></button>
            <button className="arr" aria-label="Next review" onClick={() => go(1)}><ChevronRight size={15} /></button>
          </div>
        )}
      </figure>
    </Section>
  );
}

/* ---------------------------------------------------------------- BLOG */
const fmt = (d) => new Date(`${d}T00:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric", timeZone: "UTC" });
export { fmt as formatDate };

export function Blog() {
  return (
    <Section id="blog">
      <div className="sec-head">
        <div>
          <div className="eyebrow" data-r>From Our Blog</div>
          <h2 className="serif"><Words text="Ideas, builds and learnings." /></h2>
        </div>
        <Link className="link-sm" href="/blog" data-r>View All Articles <ArrowUpRight size={12} /></Link>
      </div>
      <ul className="blog">
        {POSTS.map((p) => (
          <li key={p.slug} data-r>
            <Link href={`/blog/${p.slug}`} className="card post">
              <div className="cv" aria-hidden="true" />
              <div className="b">
                <h3>{p.title}</h3>
                <div className="pm"><small><time dateTime={p.date}>{fmt(p.date)}</time> · {p.read}</small><ArrowRight size={14} aria-hidden="true" /></div>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* ----------------------------------------------------------------- FAQ */
function FaqItem({ q, a, open, onToggle, i }) {
  const id = `faq-${i}`;
  return (
    <div className={`faq-i ${open ? "open" : ""}`}>
      <h3><button id={`${id}-b`} aria-expanded={open} aria-controls={`${id}-p`} onClick={onToggle}>
        <span>{q}</span>
        <motion.span className="faq-pl" animate={{ rotate: open ? 45 : 0 }} transition={{ duration: 0.3, ease: E }}><Plus size={16} /></motion.span>
      </button></h3>
      {/* the answer stays in the DOM when closed (crawlers + screen readers); only its height animates */}
      <div className="faq-a" id={`${id}-p`} role="region" aria-labelledby={`${id}-b`}><div><p>{a}</p></div></div>
    </div>
  );
}

export function Faq() {
  const [open, setOpen] = useState(-1);
  return (
    <Section id="faq" className="row">
      <Side label="FAQ" title="Questions, answered." />
      <div className="faq">
        {FAQ.map(([q, a], i) => (
          <div key={q} data-r>
            <FaqItem q={q} a={a} i={i} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------- CONTACT */
export function Contact() {
  return (
    <div className="wrap" id="contact">
      <div className="cta" data-r>
        <div>
          <p className="eyebrow">Let’s build together</p>
          <h2 className="serif"><Words text="Have a project in mind?" /></h2>
          <p>Let’s turn your idea into a reliable, scalable and impactful product.</p>
        </div>
        <a className="btn light" href={`mailto:${SITE.email}?subject=Project%20enquiry`}>Start a Conversation <ArrowUpRight size={14} /></a>
      </div>
    </div>
  );
}
