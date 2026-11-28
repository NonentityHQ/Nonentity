"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, ExternalLink, ArrowLeft } from "lucide-react";
import { Tilt, Magnetic, Words, CountText, rv, useLite, E } from "./ui";
import { PROJECTS } from "../lib/data";
import { POSTS } from "../lib/posts";
import { SITE } from "../lib/site";
import { formatDate } from "./sections";

const Crumbs = ({ items }) => (
  <nav className="crumbs" aria-label="Breadcrumb">
    <ol>
      {items.map(([l, h], i) => (
        <li key={l}>{h ? <Link href={h}>{l}</Link> : <span aria-current="page">{l}</span>}{i < items.length - 1 && <span aria-hidden="true">/</span>}</li>
      ))}
    </ol>
  </nav>
);

const Mock = ({ g }) => <div className="mock" style={{ background: g }}><i /><i /><i /><div className="g"><u /><u /><u /></div></div>;

const fadeUp = (d = 0) => ({ initial: { opacity: 0, y: 22 }, animate: { opacity: 1, y: 0 }, transition: { delay: d, duration: 0.75, ease: E } });

/* ------------------------------------------------------------ /work/[slug] */
export function CaseStudy({ slug }) {
  const lite = useLite();
  const p = PROJECTS.find((x) => x.id === slug);
  const others = PROJECTS.filter((x) => x.id !== slug);
  return (
    <article className="wrap page">
      <Crumbs items={[["Home", "/"], ["Work", "/work"], [p.n]]} />
      <header className="ph">
        <motion.p className="eyebrow" {...fadeUp(0.05)}>Case study</motion.p>
        <motion.h1 className="serif" {...fadeUp(0.12)}>{p.n}: <em>{p.tag}</em></motion.h1>
        <motion.p className="lead" {...fadeUp(0.22)}>{p.about}</motion.p>
        <motion.div className="cta-row" {...fadeUp(0.32)}>
          <Magnetic><a className="btn p" href={p.url} target="_blank" rel="noopener">Visit {p.host} <ArrowUpRight size={14} /></a></Magnetic>
          <Magnetic><Link className="btn o" href="/#contact">Build something similar</Link></Magnetic>
        </motion.div>
      </header>

      <motion.figure className="ph-shot card" {...fadeUp(0.4)}>
        {p.hero
          ? <img src={p.hero} alt={`${p.n} website homepage preview`} width={p.size.hero[0]} height={p.size.hero[1]} fetchPriority="high" decoding="async" />
          : <Mock g={p.g} />}
      </motion.figure>

      <section aria-labelledby="cs-nums" className="cs-sec">
        <h2 className="sr-only" id="cs-nums">{p.n} in numbers</h2>
        <div className="m-stats wide4">{p.stats.map(([a, b], i) => (
          <motion.div key={b} {...rv(lite, { opacity: 0, y: 24 }, i)}><b><CountText s={a} /></b><span>{b}</span></motion.div>
        ))}</div>
      </section>

      <section className="cs-sec cs-two" aria-labelledby="cs-does">
        <div>
          <h2 className="serif" id="cs-does"><Words text="What it does" /></h2>
          <ul className="checks">{p.pts.map((x) => <li key={x}><Check size={15} aria-hidden="true" />{x}</li>)}</ul>
        </div>
        <div>
          <h2 className="serif"><Words text="Key features" /></h2>
          <ul className="tags big">{p.features.map((f) => <li className="tag" key={f}>{f}</li>)}</ul>
          <h3 className="mini">Built with</h3>
          <div className="tags">{p.t.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
        </div>
      </section>

      {p.full && (
        <section className="cs-sec" aria-labelledby="cs-full">
          <h2 className="serif" id="cs-full"><Words text="Full-page preview" /></h2>
          <div className="fullshot card" data-lenis-prevent tabIndex={0} role="region" aria-label={`Scrollable full-page preview of ${p.n}`}>
            <img src={p.full} alt={`${p.n} full website page`} width={p.size.full[0]} height={p.size.full[1]} loading="lazy" decoding="async" />
          </div>
        </section>
      )}

      <section className="cs-sec" aria-labelledby="cs-more">
        <h2 className="serif" id="cs-more"><Words text="More from Nonentity" /></h2>
        <ul className="more">
          {others.map((o) => (
            <li key={o.id}><Link href={`/work/${o.id}`} className="card more-a"><b><o.i size={16} /></b><span><strong>{o.n}</strong><small>{o.d}</small></span><ArrowUpRight size={14} aria-hidden="true" /></Link></li>
          ))}
        </ul>
      </section>
    </article>
  );
}

/* ----------------------------------------------------------------- /work */
export function WorkIndex() {
  const lite = useLite();
  return (
    <div className="wrap page">
      <Crumbs items={[["Home", "/"], ["Work"]]} />
      <header className="ph">
        <motion.p className="eyebrow" {...fadeUp(0.05)}>Our work</motion.p>
        <motion.h1 className="serif" {...fadeUp(0.12)}>Products and projects built by Nonentity</motion.h1>
        <motion.p className="lead" {...fadeUp(0.22)}>School management SaaS, a spoken-English learning platform, a volunteer-led education initiative and an AI-assisted complaint portal — each built end to end by our team in Khandwa, India.</motion.p>
      </header>
      <ul className="grid2">
        {PROJECTS.map((p, i) => (
          <motion.li key={p.id} {...rv(lite, { opacity: 0, y: 40, rotateX: 10 }, i)}>
            <Tilt className="card proj big" max={6}>
              <Link href={`/work/${p.id}`} className="proj-a" aria-label={`${p.n} case study`}>
                <div className="thumb pop2">{p.thumb ? <img src={p.thumb} alt={`${p.n} — ${p.d}`} width={p.size.thumb[0]} height={p.size.thumb[1]} loading={i < 2 ? "eager" : "lazy"} decoding="async" /> : <Mock g={p.g} />}</div>
                <h2 className="pop2"><b><p.i size={14} /></b>{p.n}</h2>
                <p className="pop2">{p.d}</p>
              </Link>
              <div className="tags pop2">{p.t.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
              <div className="proj-links pop2"><Link href={`/work/${p.id}`}>Read case study</Link><a href={p.url} target="_blank" rel="noopener">{p.host} <ExternalLink size={11} /></a></div>
            </Tilt>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

/* ----------------------------------------------------------------- /blog */
export function BlogIndex() {
  const lite = useLite();
  return (
    <div className="wrap page">
      <Crumbs items={[["Home", "/"], ["Blog"]]} />
      <header className="ph">
        <motion.p className="eyebrow" {...fadeUp(0.05)}>From our blog</motion.p>
        <motion.h1 className="serif" {...fadeUp(0.12)}>Ideas, builds and learnings</motion.h1>
        <motion.p className="lead" {...fadeUp(0.22)}>Engineering notes on multi-tenant SaaS, Spring Boot architecture and how we take products from idea to launch.</motion.p>
      </header>
      <ul className="grid2 posts">
        {POSTS.map((p, i) => (
          <motion.li key={p.slug} {...rv(lite, { opacity: 0, y: 36, rotateX: 8 }, i)}>
            <Tilt className="card post" max={6}>
              <Link href={`/blog/${p.slug}`} className="post-a">
                <div className="cv pop2" aria-hidden="true" />
                <div className="b pop2">
                  <div className="tags">{p.tags.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
                  <h2>{p.title}</h2>
                  <p>{p.description}</p>
                  <small><time dateTime={p.date}>{formatDate(p.date)}</time> · {p.read}</small>
                  <ArrowUpRight className="go" size={13} aria-hidden="true" />
                </div>
              </Link>
            </Tilt>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------ /blog/[slug] */
export function Article({ slug }) {
  const post = POSTS.find((p) => p.slug === slug);
  const more = POSTS.filter((p) => p.slug !== slug);
  return (
    <div className="wrap page">
      <Crumbs items={[["Home", "/"], ["Blog", "/blog"], [post.title]]} />
      <article className="art">
        <header className="ph">
          <motion.div className="tags" {...fadeUp(0.05)}>{post.tags.map((t) => <span className="tag" key={t}>{t}</span>)}</motion.div>
          <motion.h1 className="serif" {...fadeUp(0.12)}>{post.title}</motion.h1>
          <motion.p className="meta" {...fadeUp(0.2)}>By {SITE.name} · <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.read}</motion.p>
        </header>
        <motion.div className="prose" {...fadeUp(0.28)}>
          <p className="lead">{post.intro}</p>
          {post.sections.map((s) => (
            <section key={s.h}>
              <h2 className="serif">{s.h}</h2>
              {s.p.map((t, i) => <p key={i}>{t}</p>)}
              {s.ul && <ul>{s.ul.map((t) => <li key={t}>{t}</li>)}</ul>}
              {s.p2 && s.p2.map((t, i) => <p key={`b${i}`}>{t}</p>)}
            </section>
          ))}
        </motion.div>
        <aside className="cta card">
          <div>
            <h2 className="serif">Building a SaaS or AI product?</h2>
            <p>Nonentity designs, builds and scales software products. Tell us what you are working on.</p>
          </div>
          <Magnetic><a className="btn p" href={`mailto:${SITE.email}?subject=Project%20enquiry`}>Start a conversation <ArrowUpRight size={14} /></a></Magnetic>
        </aside>
      </article>
      <section className="cs-sec" aria-labelledby="more-posts">
        <h2 className="serif" id="more-posts">Keep reading</h2>
        <ul className="more">
          {more.map((m) => <li key={m.slug}><Link href={`/blog/${m.slug}`} className="card more-a"><span><strong>{m.title}</strong><small>{m.read}</small></span><ArrowUpRight size={14} aria-hidden="true" /></Link></li>)}
        </ul>
        <Link className="back" href="/blog"><ArrowLeft size={14} /> All articles</Link>
      </section>
    </div>
  );
}
