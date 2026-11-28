import { SITE, abs, PRODUCT_SITES } from "../../lib/site";
import { PROJECTS, SERVICES, TEAM } from "../../lib/data";
import { POSTS } from "../../lib/posts";

export const dynamic = "force-static";

/* llms.txt — a curated, Markdown map of the site for LLMs / AI answer engines (see https://llmstxt.org) */
export function GET() {
  const md = `# Nonentity

> Nonentity is an independent software studio in Khandwa, Madhya Pradesh, India. We design, build and scale SaaS products, custom software, AI systems and agents, and automation. We built Campusinit (WhatsApp-first school management software), Persona English (spoken English learning platform) and the website for Empirical Shiksha Abhiyan (a volunteer-led education initiative).

Founders: ${TEAM.map((t) => `${t.n} (${t.r})`).join("; ")}. Contact: ${SITE.email}.

## Key pages
- [Home](${abs("/")}): what Nonentity does, services, team, FAQ
- [Our work](${abs("/work")}): all products and case studies
- [Blog](${abs("/blog")}): engineering notes on SaaS architecture, Spring Boot and product development
- [Full content for LLMs](${abs("/llms-full.txt")}): the whole site as one Markdown file

## Products and case studies
${PROJECTS.map((p) => `- [${p.n}](${abs(`/work/${p.id}`)}): ${p.d} Live site: ${p.url}`).join("\n")}

## Official product websites
${PRODUCT_SITES.map((p) => `- [${p.name}](${p.url}): ${p.host}`).join("\n")}

## Services
${SERVICES.map(([, n, d]) => `- ${n}: ${d}`).join("\n")}

## Blog articles
${POSTS.map((p) => `- [${p.title}](${abs(`/blog/${p.slug}`)}): ${p.description}`).join("\n")}

## Optional
- [RSS feed](${abs("/feed.xml")})
- [Sitemap](${abs("/sitemap.xml")})
`;
  return new Response(md, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
