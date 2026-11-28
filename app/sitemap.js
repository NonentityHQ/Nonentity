import { abs } from "../lib/site";
import { PROJECTS } from "../lib/data";
import { POSTS } from "../lib/posts";

/* bump when site content materially changes — a truthful lastmod helps crawlers prioritise */
const UPDATED = new Date("2026-11-28T00:00:00Z");

export default function sitemap() {
  return [
    { url: abs("/"), lastModified: UPDATED, changeFrequency: "weekly", priority: 1, images: [abs("/opengraph-image.png")] },
    { url: abs("/work"), lastModified: UPDATED, changeFrequency: "monthly", priority: 0.9 },
    ...PROJECTS.map((p) => ({ url: abs(`/work/${p.id}`), lastModified: UPDATED, changeFrequency: "monthly", priority: 0.8, ...(p.hero ? { images: [abs(p.hero)] } : {}) })),
    { url: abs("/blog"), lastModified: new Date(POSTS[0].date), changeFrequency: "weekly", priority: 0.8 },
    ...POSTS.map((p) => ({ url: abs(`/blog/${p.slug}`), lastModified: new Date(p.modified || p.date), changeFrequency: "monthly", priority: 0.7 })),
  ];
}
