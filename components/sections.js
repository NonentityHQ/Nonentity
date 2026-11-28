"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import {
  ArrowUpRight, Play, ChevronLeft, ChevronRight, ArrowLeft, ArrowRight, Github, Linkedin,
  ExternalLink, Quote, X, Check, MoreHorizontal, Plus, Mail,
} from "lucide-react";
import { Tilt, Magnetic, Section, Words, Count, CountText, Side, rv, useLite, E } from "./ui";
import { useReady } from "./ctx";
import Anchor from "./Anchor";
import { STATS, PROJECTS, SERVICES, STEPS, TEAM, TECH, REVIEWS, FAQ } from "../lib/data";
import { POSTS } from "../lib/posts";
import { SITE } from "../lib/site";

/* ---------------------------------------------------------------- HERO */
function Logo3D() {
  return (
    <div className="float">
      <Tilt max={24} className="logo3d" glare={false}>
        {[5, 4, 3, 2, 1].map((i) => <i key={i} className="ly" style={{ transform: `translateZ(${-i * 7}px)` }} />)}
        <div className="face"><span>N</span></div>
      </Tilt>
    </div>
  );
}

export function Hero() {
  const ready = useReady();
  const lite = useLite();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, 120]);
  const rz = useTransform(scrollY, [0, 700], [0, 24]);
  const ry = useTransform(scrollY, [0, 700], [0, 45]);
  const st = ready ? "show" : "hidden";
  const line = { hidden: { y: "115%" }, show: { y: 0 } };
  const up = (d) => ({ initial: { opacity: 0, y: 22 }, animate: ready ? { opacity: 1, y: 0 } : {}, transition: { delay: d, duration: 0.8, ease: E } });
  return (
    <div className="hero-wrap" id="home">
      <div className="wrap hero">
        <div>
          <motion.p className="eyebrow" initial={{ opacity: 0, x: -20 }} animate={ready ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.1, duration: 0.7, ease: E }}>Independent software studio in India</motion.p>
          <motion.h1 className="serif" initial="hidden" animate={st} transition={{ staggerChildren: 0.13, delayChildren: 0.2 }}>
            {["Engineering digital", "products that create"].map((t) => (
              <span className="mask" key={t}><motion.span variants={line} transition={{ duration: 0.95, ease: E }}>{t}{" "}</motion.span></span>
            ))}
            <span className="mask"><motion.em variants={line} transition={{ duration: 0.95, ease: E }}>real impact.</motion.em></span>
          </motion.h1>
          <motion.p className="lead" {...up(0.85)}>
            We design, build and scale custom software, SaaS products, AI systems and automation for schools, institutes, businesses and growing teams.
          </motion.p>
          <motion.div className="cta-row" {...up(1.0)}>
            <Magnetic><Anchor className="btn p" href="/#contact">Start a Project <ArrowUpRight size={14} /></Anchor></Magnetic>
            <Magnetic><Anchor className="btn o" href="/#work"><Play size={13} /> Watch Our Work</Anchor></Magnetic>
          </motion.div>
          <motion.p className="chips" initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : {}} transition={{ delay: 1.25, duration: 0.8 }}>SaaS products &nbsp;•&nbsp; AI systems &nbsp;•&nbsp; Automation &nbsp;•&nbsp; School ERP</motion.p>
        </div>
        <motion.div className="stage" aria-hidden="true" style={lite ? undefined : { y, rotateZ: rz, rotateY: ry }} initial={{ opacity: 0, scale: 0.7 }} animate={ready ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 1.3, delay: 0.3, ease: E }}>
          <div className="orbit"><i /></div><div className="orbit b"><i /></div>
          <Logo3D />
        </motion.div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------- STATS */
export function Stats() {
  const lite = useLite();
  return (
    <div className="wrap">
      <motion.div className="stats glow-b" role="list" aria-label="Nonentity in numbers" {...rv(lite, { opacity: 0, y: 44, rotateX: 10 })}>
        {STATS.map(([Icon, n, s, l], i) => (
          <motion.div className="stat" role="listitem" key={l} whileHover={{ y: -4 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
            <motion.span initial={{ scale: 0, rotate: -90 }} whileInView={{ scale: 1, rotate: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 + i * 0.1, type: "spring", stiffness: 220, damping: 16 }}><Icon size={34} strokeWidth={1.4} /></motion.span>
            <div><b><Count to={n} suffix={s} /></b><span>{l}</span></div>
          </motion.div>
        ))}
      </motion.div>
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
    window.__lenis?.stop();
    const sw = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden"; document.body.style.paddingRight = sw ? `${sw}px` : "";
    closeRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", k); window.__lenis?.start();
      document.body.style.overflow = ""; document.body.style.paddingRight = "";
      prev?.focus?.();
    };
  }, [onClose]);
  const list = { show: { transition: { staggerChildren: 0.06, delayChildren: 0.2 } } };
  const item = { hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: E } } };
  return (
    <motion.div className="modal-bg" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} onClick={onClose}>
      <motion.div ref={boxRef} className="modal" role="dialog" aria-modal="true" aria-label={`${p.n} case study`} onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, scale: 0.9, y: 70, rotateX: 10 }} animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 40 }} transition={{ type: "spring", damping: 28, stiffness: 240, mass: 0.9 }} style={{ transformPerspective: 1400 }}>
        <button ref={closeRef} className="m-x" onClick={onClose} aria-label="Close"><X size={16} /></button>
        <motion.div className="m-info" data-lenis-prevent variants={list} initial="hidden" animate="show">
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
        <div className="m-shot" data-lenis-prevent>
          {p.full
            ? <img src={p.full} alt={`${p.n} website full-page preview`} width={p.size.full[0]} height={p.size.full[1]} decoding="async" />
            : <Mock g={p.g} />}
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Work() {
  const lite = useLite();
  const track = useRef(null);
  const [sel, setSel] = useState(null);
  const scroll = (d) => track.current?.scrollBy({ left: d * 340, behavior: "smooth" });
  return (
    <>
      <Section id="work">
        <Side label="Our Work" title="Products we’ve built." text="Real-world software for education, learning and operations — from school management SaaS to AI-assisted portals.">
          <Magnetic><Link className="btn o" href="/work">View All Projects <ArrowUpRight size={13} /></Link></Magnetic>
        </Side>
        <div className="car">
          <ul className="track" ref={track} data-lenis-prevent-wheel aria-label="Projects">
            {PROJECTS.map((p, i) => (
              <motion.li key={p.id} {...rv(lite, { opacity: 0, x: 70, rotateY: -18 }, i)} className="proj-w">
                <Tilt className="card proj" max={10} onClick={() => setSel(p)}>
                  <button className="thumb pop2" onClick={() => setSel(p)} aria-label={`Open ${p.n} case study preview`}>
                    {p.thumb
                      ? <img src={p.thumb} alt={`${p.n} — ${p.d}`} width={p.size.thumb[0]} height={p.size.thumb[1]} loading="lazy" decoding="async" />
                      : <Mock g={p.g} />}
                    <span className="view">Quick view <ArrowUpRight size={12} /></span>
                  </button>
                  <h3 className="pop2"><b><p.i size={14} /></b>{p.n}</h3>
                  <p className="pop2">{p.d}</p>
                  <div className="tags pop2">{p.t.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
                  <div className="proj-links pop2">
                    <Link href={`/work/${p.id}`} onClick={(e) => e.stopPropagation()}>Case study</Link>
                    <a href={p.url} target="_blank" rel="noopener" onClick={(e) => e.stopPropagation()}>{p.host} <ExternalLink size={11} /></a>
                  </div>
                </Tilt>
              </motion.li>
            ))}
          </ul>
          <div className="arrows">
            <button className="arr" aria-label="Previous project" onClick={() => scroll(-1)}><ArrowLeft size={15} /></button>
            <button className="arr f" aria-label="Next project" onClick={() => scroll(1)}><ArrowRight size={15} /></button>
          </div>
        </div>
      </Section>
      <AnimatePresence>{sel && <Modal p={sel} onClose={() => setSel(null)} />}</AnimatePresence>
    </>
  );
}

/* ------------------------------------------------------------ SERVICES */
export function Services() {
  const lite = useLite();
  return (
    <Section id="services">
      <Side label="Our Services" title="What we do." text="End-to-end product engineering, from idea to scale — custom software, AI and automation.">
      </Side>
      <ul className="svc">
        {SERVICES.map(([Icon, t, d], i) => (
          <motion.li key={t} {...rv(lite, { opacity: 0, y: 36, rotateX: -14 }, i)}>
            <Tilt className="card" max={12}>
              <Icon className="ic pop" size={30} strokeWidth={1.4} aria-hidden="true" />
              <div className="pop2"><h3>{t}</h3><p>{d}</p></div>
              <ArrowUpRight className="go" size={14} aria-hidden="true" />
            </Tilt>
          </motion.li>
        ))}
      </ul>
    </Section>
  );
}

/* ------------------------------------------------------------ APPROACH */
export function Approach() {
  const lite = useLite();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.55"] });
  return (
    <Section id="about">
      <Side label="Our Approach" title="A simple, focused way to build." text="Four stages, each reducing a specific risk — so an idea becomes a dependable product.">
      </Side>
      <ol className="steps" ref={ref}>
        <motion.i className="fill" aria-hidden="true" style={{ scaleX: scrollYProgress }} />
        {STEPS.map(([t, d], i) => (
          <motion.li className="step" key={t} {...rv(lite, { opacity: 0, y: 28, rotateY: 18 }, i * 1.5)}>
            <b aria-hidden="true">{String(i + 1).padStart(2, "0")}</b><h3>{t}</h3><p>{d}</p>
          </motion.li>
        ))}
      </ol>
    </Section>
  );
}

/* ---------------------------------------------------------------- TEAM */
function Avatar({ src, name }) {
  const [ok, setOk] = useState(!!src);
  const ref = useRef(null);
  useEffect(() => { if (ref.current?.complete && ref.current.naturalWidth === 0) setOk(false); }, []);
  return <div className="av pop">{ok ? <img ref={ref} src={src} alt={`${name}, co-founder of Nonentity`} width={640} height={640} loading="lazy" decoding="async" onError={() => setOk(false)} /> : name[0]}</div>;
}

const Soc = ({ gh, li, name }) => (
  <div className="soc">
    {gh && <a href={gh} target="_blank" rel="noopener noreferrer me" aria-label={`${name} on GitHub`}><Github size={13} /></a>}
    {li && <a href={li} target="_blank" rel="noopener noreferrer me" aria-label={`${name} on LinkedIn`}><Linkedin size={13} /></a>}
  </div>
);

export function Team() {
  const lite = useLite();
  return (
    <Section id="team">
      <Side label="The Team" title="The minds behind Nonentity." text="A builder duo with a shared vision — to create products that solve real-world problems." />
      <div className="founders">
        {TEAM.map((f) => (
          <motion.article key={f.n} {...rv(lite, { opacity: 0, y: 50, rotateX: 12 })}>
            <Tilt className="card fd" max={4}>
              <Avatar src={f.img} name={f.n} />
              <div className="pop2 fd-b">
                <h3>{f.n}</h3><small>{f.r}</small>
                <p>{f.d}</p>
                <div className="tags">{f.t.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
                {f.ach && <ul className="ach">{f.ach.map(([I, x]) => <li key={x}><I size={14} aria-hidden="true" />{x}</li>)}</ul>}
                <Soc gh={f.gh} li={f.li} name={f.n} />
              </div>
            </Tilt>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}

/* ---------------------------------------------------------------- TECH */
export function Tech() {
  const lite = useLite();
  return (
    <Section id="tech">
      <Side label="Our Tech Stack" text="Tools and technologies we use to build reliable, scalable products.">
        <h2 className="sr-only">Technology stack: Java, Spring Boot, React, Next.js, Python, PostgreSQL, AWS and more</h2>
      </Side>
      <ul className="tech">
        {TECH.map(([src, n, inv], i) => (
          <motion.li key={n} {...rv(lite, { opacity: 0, rotateX: -50, y: 24 }, i * 0.4)}>
            <Tilt className="tk" max={18}>
              {src ? <img className={`pop ${inv ? "inv" : ""}`} src={src} alt={`${n} logo`} width={36} height={36} loading="lazy" decoding="async" /> : <MoreHorizontal className="pop" aria-hidden="true" />}
              <em>{n}</em>
            </Tilt>
          </motion.li>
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
        <motion.span className="faq-pl" animate={{ rotate: open ? 135 : 0 }} transition={{ duration: 0.35, ease: E }}><Plus size={16} /></motion.span>
      </button></h3>
      {/* answer stays in the DOM when closed (crawlers + screen readers); only its height animates */}
      <div className="faq-a" id={`${id}-p`} role="region" aria-labelledby={`${id}-b`}><div><p>{a}</p></div></div>
    </div>
  );
}

export function Faq() {
  const [open, setOpen] = useState(0);
  const lite = useLite();
  return (
    <Section id="faq">
      <Side label="FAQ" title="Questions, answered." text="What teams ask before they build software with us." />
      <div className="faq">
        {FAQ.map(([q, a], i) => (
          <motion.div key={q} {...rv(lite, { opacity: 0, y: 24 }, i)}>
            <FaqItem q={q} a={a} i={i} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------- REVIEWS */
export function Reviews() {
  const [i, setI] = useState(0);
  const r = REVIEWS[i];
  const go = (d) => setI((i + d + REVIEWS.length) % REVIEWS.length);
  return (
    <Section id="reviews">
      <Side label="What People Say" title="Feedback from our clients." />
      <figure className={`tst ${REVIEWS.length < 2 ? "one" : ""}`}>
        <Tilt className="card quote" max={4}>
          <Quote className="pop" size={30} fill="currentColor" aria-hidden="true" />
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={i} className="pop2" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.35, ease: E }}>
              <blockquote><p>“{r.q}”</p></blockquote>
              <figcaption className="who"><b aria-hidden="true">{r.n[0]}</b><div>{r.n}<span>{r.c}</span></div></figcaption>
            </motion.div>
          </AnimatePresence>
        </Tilt>
        {REVIEWS.length > 1 && (
          <div className="arrows h">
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
      <Side label="From Our Blog" title="Ideas, builds and learnings." text="Engineering notes on SaaS architecture, Spring Boot and product development." />
      <div className="blog">
        {POSTS.map((p) => (
          <Tilt key={p.slug} className="card post" max={9}>
            <Link href={`/blog/${p.slug}`} className="post-a">
              <div className="cv pop2" aria-hidden="true" />
              <div className="b pop2"><h3>{p.title}</h3><small><time dateTime={p.date}>{fmt(p.date)}</time> · {p.read}</small><ArrowUpRight className="go" size={13} aria-hidden="true" /></div>
            </Link>
          </Tilt>
        ))}
        <Link className="btn o" href="/blog">View All Articles <ArrowUpRight size={13} /></Link>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------- CONTACT */
export function Contact() {
  const lite = useLite();
  return (
    <div className="wrap" id="contact">
      <motion.div className="cta glow-b" {...rv(lite, { opacity: 0, rotateX: 12, y: 50 })}>
        <div>
          <p className="eyebrow">Let’s build together</p>
          <h2 className="serif"><Words text="Have a project in mind?" /></h2>
          <p>Let’s turn your idea into a reliable, scalable and impactful product.</p>
        </div>
        <Magnetic s={0.4}><a className="btn p" href={`mailto:${SITE.email}?subject=Project%20enquiry`}><Mail size={14} /> Start a Conversation <ArrowUpRight size={14} /></a></Magnetic>
      </motion.div>
    </div>
  );
}
