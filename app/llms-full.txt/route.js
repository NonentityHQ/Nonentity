import { SITE, abs, PRODUCT_SITES } from "../../lib/site";
import { PROJECTS, SERVICES, TEAM, STEPS, TECH, FAQ } from "../../lib/data";
import { POSTS } from "../../lib/posts";

export const dynamic = "force-static";

export function GET() {
  const parts = [];
  parts.push(`# Nonentity — full site content\n\n> ${SITE.description}\n\nCanonical site: ${abs("/")} · Contact: ${SITE.email} · Location: Khandwa, Madhya Pradesh, India`);

  parts.push(`## About\nNonentity is an independent software studio. ${SITE.tagline} We design, build and scale modern software products, AI systems and automation for education, business and growing teams.`);

  parts.push(`## Services\n${SERVICES.map(([, n, d]) => `### ${n}\n${d}`).join("\n\n")}`);

  parts.push(`## How we work\n${STEPS.map(([t, d], i) => `${i + 1}. **${t}** — ${d}`).join("\n")}`);

  parts.push(`## Products and case studies\n${PROJECTS.map((p) => `### ${p.n} — ${p.tag}\n- Website: ${p.url}\n- Case study: ${abs(`/work/${p.id}`)}\n- Tags: ${p.t.join(", ")}\n\n${p.about}\n\nWhat it does:\n${p.pts.map((x) => `- ${x}`).join("\n")}\n\nKey features: ${p.features.join("; ")}.`).join("\n\n")}`);

  parts.push(`## Official product websites\n${PRODUCT_SITES.map((p) => `- ${p.name}: ${p.url}`).join("\n")}`);

  parts.push(`## Team\n${TEAM.map((t) => `### ${t.n} — ${t.r}\n${t.d}\nSkills: ${t.t.join(", ")}.\nGitHub: ${t.gh} · LinkedIn: ${t.li}`).join("\n\n")}`);

  parts.push(`## Technology stack\n${TECH.filter((t) => t[0]).map((t) => t[1]).join(", ")}.`);

  parts.push(`## Frequently asked questions\n${FAQ.map(([q, a]) => `**${q}**\n${a}`).join("\n\n")}`);

  parts.push(`## Blog\n${POSTS.map((p) => `### ${p.title}\nURL: ${abs(`/blog/${p.slug}`)} · Published ${p.date}\n\n${p.intro}\n\n${p.sections.map((s) => `#### ${s.h}\n${[...s.p, ...(s.ul ? s.ul.map((x) => `- ${x}`) : []), ...(s.p2 || [])].join("\n\n")}`).join("\n\n")}`).join("\n\n---\n\n")}`);

  return new Response(parts.join("\n\n") + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
