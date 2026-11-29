"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, ExternalLink, ArrowLeft } from "lucide-react";
import { Words, CountText, E } from "./ui";
import { PROJECTS, SERVICE_PAGES, STEPS, TEAM } from "../lib/data";
import { POSTS } from "../lib/posts";
import { SITE } from "../lib/site";
import { formatDate, Avatar, Soc } from "./sections";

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
          <a className="btn p" href={p.url} target="_blank" rel="noopener">Visit {p.host} <ArrowUpRight size={14} /></a>
          <Link className="btn o" href="/#contact">Build something similar</Link>
        </motion.div>
      </header>

      <motion.figure className="ph-shot card" {...fadeUp(0.4)}>
        {p.hero
          ? <img src={p.hero} alt={`${p.n} website homepage preview`} width={p.size.hero[0]} height={p.size.hero[1]} fetchPriority="high" decoding="async" />
          : <Mock g={p.g} />}
      </motion.figure>

      <section aria-labelledby="cs-nums" className="cs-sec">
        <h2 className="sr-only" id="cs-nums">{p.n} in numbers</h2>
        <div className="m-stats wide4">{p.stats.map(([a, b]) => (
          <div key={b} data-r><b><CountText s={a} /></b><span>{b}</span></div>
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
          <div className="fullshot card" tabIndex={0} role="region" aria-label={`Scrollable full-page preview of ${p.n}`}>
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

/* ------------------------------------------------------------ /team/[slug] */
export function FounderPage({ slug }) {
  const f = TEAM.find((x) => x.slug === slug);
  const other = TEAM.filter((x) => x.slug !== slug);
  return (
    <article className="wrap page">
      <Crumbs items={[["Home", "/"], ["Team", "/#team"], [f.n]]} />
      <header className="fp">
        <motion.div {...fadeUp(0.1)} className="fp-photo card"><Avatar src={f.img} name={f.n} /></motion.div>
        <div className="fp-info">
          <motion.p className="eyebrow" {...fadeUp(0.05)}>Co-founder</motion.p>
          <motion.h1 className="serif" {...fadeUp(0.12)}>{f.n}</motion.h1>
          <motion.p className="fp-role" {...fadeUp(0.18)}>{f.r}</motion.p>
          <motion.p className="lead" {...fadeUp(0.24)}>{f.d}</motion.p>
          <motion.div {...fadeUp(0.3)}>
            <Soc gh={f.gh} li={f.li} name={f.n} />
            <div className="cta-row"><Link className="btn p" href="/#contact">Work with us <ArrowUpRight size={14} /></Link><Link className="btn o" href="/work">See our work</Link></div>
          </motion.div>
        </div>
      </header>

      <section className="cs-sec cs-two" aria-labelledby="fp-h">
        <div>
          <h2 className="serif" id="fp-h"><Words text="Highlights" /></h2>
          <ul className="checks">{f.ach.map(([Icon, t]) => <li key={t} data-r><Icon size={15} />{t}</li>)}</ul>
        </div>
        <div>
          <h2 className="serif"><Words text="Skills and tools" /></h2>
          <div className="tags big">{f.t.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
        </div>
      </section>

      <section className="cs-sec" aria-labelledby="fp-more">
        <h2 className="serif" id="fp-more"><Words text="Meet the other co-founder" /></h2>
        <ul className="more">
          {other.map((o) => (
            <li key={o.slug} data-r><Link href={`/team/${o.slug}`} className="card more-a"><b>{o.n[0]}</b><span><strong>{o.n}</strong><small>{o.r}</small></span><ArrowUpRight size={14} aria-hidden="true" /></Link></li>
          ))}
        </ul>
      </section>
    </article>
  );
}

/* ------------------------------------------------------- /services/[slug] */
export function ServicePage({ slug }) {
  const sv = SERVICE_PAGES.find((x) => x.slug === slug);
  const works = PROJECTS.filter((x) => x.sv?.includes(slug));
  const others = SERVICE_PAGES.filter((x) => x.slug !== slug);
  return (
    <article className="wrap page">
      <Crumbs items={[["Home", "/"], ["Services", "/#services"], [sv.n]]} />
      <header className="ph">
        <motion.p className="eyebrow" {...fadeUp(0.05)}>Service</motion.p>
        <motion.h1 className="serif" {...fadeUp(0.12)}>{sv.n}: <em>{sv.tag}</em></motion.h1>
        <motion.p className="lead" {...fadeUp(0.22)}>{sv.intro}</motion.p>
        <motion.div className="cta-row" {...fadeUp(0.32)}>
          <Link className="btn p" href="/#contact">Start a project <ArrowUpRight size={14} /></Link>
          <Link className="btn o" href="/work">See our work</Link>
        </motion.div>
      </header>

      <section className="cs-sec cs-two" aria-labelledby="sv-build">
        <div>
          <h2 className="serif" id="sv-build"><Words text="What we build" /></h2>
          <ul className="checks">{sv.builds.map((b) => <li key={b} data-r><Check size={15} />{b}</li>)}</ul>
        </div>
        <div>
          <h2 className="serif"><Words text="Built with" /></h2>
          <div className="tags big">{sv.stack.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
          <p className="mini">How we work</p>
          <ol className="sv-steps">{STEPS.map(([t, d], i) => <li key={t}><b>{String(i + 1).padStart(2, "0")}</b><span><strong>{t}</strong>{d}</span></li>)}</ol>
        </div>
      </section>

      {works.length > 0 && (
        <section className="cs-sec" aria-labelledby="sv-work">
          <h2 className="serif" id="sv-work"><Words text="Where we have done this" /></h2>
          <ul className="more">
            {works.map((o) => (
              <li key={o.id} data-r><Link href={`/work/${o.id}`} className="card more-a"><b><o.i size={16} /></b><span><strong>{o.n}</strong><small>{o.d}</small></span><ArrowUpRight size={14} aria-hidden="true" /></Link></li>
            ))}
          </ul>
        </section>
      )}

      <section className="cs-sec" aria-labelledby="sv-more">
        <h2 className="serif" id="sv-more"><Words text="Other services" /></h2>
        <ul className="more">
          {others.map((o) => (
            <li key={o.slug} data-r><Link href={`/services/${o.slug}`} className="card more-a"><b><o.i size={16} /></b><span><strong>{o.n}</strong><small>{o.d}</small></span><ArrowUpRight size={14} aria-hidden="true" /></Link></li>
          ))}
        </ul>
      </section>
    </article>
  );
}

/* ----------------------------------------------------------------- /work */
export function WorkIndex() {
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
          <li key={p.id} data-r>
            <div className="card proj big">
              <Link href={`/work/${p.id}`} className="proj-a" aria-label={`${p.n} case study`}>
                <div className="thumb">{p.thumb ? <img src={p.thumb} alt={`${p.n} — ${p.d}`} width={p.size.thumb[0]} height={p.size.thumb[1]} loading={i < 2 ? "eager" : "lazy"} decoding="async" /> : <Mock g={p.g} />}</div>
                <h2><b><p.i size={14} /></b>{p.n}</h2>
                <p>{p.d}</p>
              </Link>
              <div className="tags">{p.t.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
              <div className="proj-links"><Link href={`/work/${p.id}`}>Read case study</Link><a href={p.url} target="_blank" rel="noopener">{p.host} <ExternalLink size={11} /></a></div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ----------------------------------------------------------------- /blog */
export function BlogIndex() {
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
          <li key={p.slug} data-r>
            <div className="card post">
              <Link href={`/blog/${p.slug}`} className="post-a">
                <div className="cv" aria-hidden="true" />
                <div className="b">
                  <div className="tags">{p.tags.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
                  <h2>{p.title}</h2>
                  <p>{p.description}</p>
                  <small><time dateTime={p.date}>{formatDate(p.date)}</time> · {p.read}</small>
                  <ArrowUpRight className="go" size={13} aria-hidden="true" />
                </div>
              </Link>
            </div>
          </li>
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
          <a className="btn p" href={`mailto:${SITE.email}?subject=Project%20enquiry`}>Start a conversation <ArrowUpRight size={14} /></a>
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
