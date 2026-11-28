import { SITE, abs } from "../lib/site";

/* Search engines AND AI search / answer engines are explicitly welcome — that is how the site gets cited in
   Google, Bing, ChatGPT, Claude, Perplexity & Apple answers. To opt out of AI *training* only, move
   "GPTBot", "Google-Extended", "ClaudeBot", "Applebot-Extended" and "CCBot" into a `disallow: "/"` rule. */
const AI_AND_SEARCH = [
  "Googlebot", "Bingbot", "DuckDuckBot", "Applebot", "YandexBot",
  "OAI-SearchBot", "ChatGPT-User", "GPTBot",
  "Claude-SearchBot", "Claude-User", "ClaudeBot",
  "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot-Extended", "Amazonbot", "MistralAI-User", "CCBot",
];

export default function robots() {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/"] },
      ...AI_AND_SEARCH.map((userAgent) => ({ userAgent, allow: "/" })),
    ],
    sitemap: abs("/sitemap.xml"),
    host: SITE.url,
  };
}
