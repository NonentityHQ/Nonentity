/* JSON-LD builders (schema.org). Only facts that are visible on the site are included. */
import { SITE, abs } from "./site";
import { PROJECTS, SERVICES, TEAM, FAQ } from "./data";
import { POSTS } from "./posts";

export const ID = { org: abs("/#organization"), web: abs("/#website") };
const personId = (n) => abs(`/#${n.toLowerCase().replace(/\s+/g, "-")}`);
const sameAs = () => Object.values(SITE.socials).filter(Boolean);

export const crumbs = (items) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(path) })),
});

export function globalGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": ID.org,
        name: SITE.name,
        url: abs("/"),
        logo: { "@type": "ImageObject", url: abs("/icon-512.png"), width: 512, height: 512 },
        image: abs("/opengraph-image.png"),
        description: SITE.description,
        slogan: SITE.tagline,
        email: SITE.email,
        address: { "@type": "PostalAddress", addressLocality: SITE.address.locality, addressRegion: SITE.address.region, addressCountry: SITE.address.country },
        areaServed: { "@type": "Country", name: "India" },
        founder: TEAM.map((t) => ({ "@id": personId(t.n) })),
        knowsAbout: ["Software development", "SaaS product development", "Artificial intelligence", "AI agents", "Automation", "School management software", "Educational technology", "Spring Boot", "React", "Next.js", "Python"],
        makesOffer: SERVICES.map(([, name, description]) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name, description, provider: { "@id": ID.org } } })),
        ...(sameAs().length ? { sameAs: sameAs() } : {}),
      },
      {
        "@type": "WebSite", "@id": ID.web, url: abs("/"), name: SITE.name, description: SITE.description,
        inLanguage: SITE.lang, publisher: { "@id": ID.org },
      },
      ...TEAM.map((t) => ({
        "@type": "Person", "@id": personId(t.n), name: t.n, jobTitle: t.r, description: t.d,
        worksFor: { "@id": ID.org }, knowsAbout: t.t, image: abs(t.img), sameAs: [t.gh, t.li].filter(Boolean),
      })),
    ],
  };
}

export function homeGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage", "@id": abs("/#webpage"), url: abs("/"), name: SITE.title, description: SITE.description,
        isPartOf: { "@id": ID.web }, about: { "@id": ID.org }, inLanguage: SITE.lang,
        primaryImageOfPage: { "@type": "ImageObject", url: abs("/opengraph-image.png"), width: 1200, height: 630 },
      },
      {
        "@type": "ItemList", name: "Products and projects by Nonentity",
        itemListElement: PROJECTS.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.n, url: abs(`/work/${p.id}`) })),
      },
      {
        "@type": "FAQPage", "@id": abs("/#faq"), mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
      },
    ],
  };
}

export function productNode(p) {
  const common = { name: p.n, url: p.url, description: p.about, ...(p.hero ? { image: abs(p.hero) } : {}) };
  if (p.schema === "ngo") {
    return { "@type": "NGO", "@id": abs(`/work/${p.id}#subject`), ...common, name: "Empirical Shiksha Abhiyan Samiti", alternateName: p.n, areaServed: { "@type": "City", name: "Khandwa" }, location: { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: "Khandwa", addressRegion: "Madhya Pradesh", addressCountry: "IN" } } };
  }
  return { "@type": "SoftwareApplication", "@id": abs(`/work/${p.id}#subject`), ...common, applicationCategory: p.category, operatingSystem: p.os, creator: { "@id": ID.org }, featureList: p.features };
}

export function caseGraph(p) {
  const url = abs(`/work/${p.id}`);
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", "@id": `${url}#webpage`, url, name: p.metaTitle, description: p.metaDesc, isPartOf: { "@id": ID.web }, about: { "@id": abs(`/work/${p.id}#subject`) }, inLanguage: SITE.lang, breadcrumb: { "@id": `${url}#breadcrumb` } },
      { ...crumbs([["Home", "/"], ["Work", "/work"], [p.n, `/work/${p.id}`]]), "@id": `${url}#breadcrumb` },
      productNode(p),
    ],
  };
}

export function founderGraph(f) {
  const url = abs(`/team/${f.slug}`);
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "ProfilePage", "@id": `${url}#webpage`, url, name: `${f.n} — ${f.r}`, isPartOf: { "@id": ID.web }, inLanguage: SITE.lang, mainEntity: { "@id": personId(f.n) }, breadcrumb: { "@id": `${url}#breadcrumb` } },
      { ...crumbs([["Home", "/"], ["Team", "/#team"], [f.n, `/team/${f.slug}`]]), "@id": `${url}#breadcrumb` },
      { "@type": "Person", "@id": personId(f.n), name: f.n, jobTitle: f.r, description: f.d, url, worksFor: { "@id": ID.org }, knowsAbout: f.t, sameAs: [f.gh, f.li].filter(Boolean) },
    ],
  };
}

export function serviceGraph(sv) {
  const url = abs(`/services/${sv.slug}`);
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", "@id": `${url}#webpage`, url, name: `${sv.n} — Nonentity`, description: sv.d, isPartOf: { "@id": ID.web }, inLanguage: SITE.lang, breadcrumb: { "@id": `${url}#breadcrumb` } },
      { ...crumbs([["Home", "/"], ["Services", "/#services"], [sv.n, `/services/${sv.slug}`]]), "@id": `${url}#breadcrumb` },
      { "@type": "Service", "@id": `${url}#service`, name: sv.n, description: sv.d, url, provider: { "@id": ID.org }, areaServed: "Worldwide" },
    ],
  };
}

export function postGraph(post) {
  const url = abs(`/blog/${post.slug}`);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting", "@id": `${url}#article`, mainEntityOfPage: { "@type": "WebPage", "@id": url }, headline: post.title,
        description: post.description, datePublished: post.date, dateModified: post.modified || post.date,
        author: { "@id": ID.org }, publisher: { "@id": ID.org }, image: abs("/opengraph-image.png"), inLanguage: SITE.lang,
        keywords: post.tags.join(", "), articleSection: post.tags[0],
      },
      { ...crumbs([["Home", "/"], ["Blog", "/blog"], [post.title, `/blog/${post.slug}`]]), "@id": `${url}#breadcrumb` },
    ],
  };
}

export function blogGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Blog", "@id": abs("/blog#blog"), url: abs("/blog"), name: "Nonentity Blog", description: "Engineering notes on SaaS architecture, Spring Boot, AI and product development.", publisher: { "@id": ID.org }, inLanguage: SITE.lang,
        blogPost: POSTS.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: abs(`/blog/${p.slug}`), datePublished: p.date })) },
      crumbs([["Home", "/"], ["Blog", "/blog"]]),
    ],
  };
}

export function workGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "CollectionPage", "@id": abs("/work#page"), url: abs("/work"), name: "Our work — products built by Nonentity", isPartOf: { "@id": ID.web }, inLanguage: SITE.lang },
      { "@type": "ItemList", itemListElement: PROJECTS.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.n, url: abs(`/work/${p.id}`) })) },
      crumbs([["Home", "/"], ["Work", "/work"]]),
    ],
  };
}
