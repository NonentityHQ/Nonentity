# Nonentity — Next.js + GSAP + Framer Motion

    npm install
    npm run dev      # http://localhost:3000
    npm run build && npm start

## Before you deploy
1. Copy `.env.example` → `.env.local` and set `NEXT_PUBLIC_SITE_URL` to your real https domain.
2. Company social profiles (optional): fill `SITE.socials` in `lib/site.js` — only filled ones are shown / added to schema.
3. Submit `https://<your-domain>/sitemap.xml` in Google Search Console + Bing Webmaster Tools.

## Where things live
- `lib/data.js` — projects (real https URLs), services, team, FAQ.   `lib/posts.js` — blog articles.
- `lib/site.js` — domain, title, description, keywords, product domains.   `lib/schema.js` — JSON-LD.
- `app/robots.js`, `app/sitemap.js`, `app/manifest.js`, `app/feed.xml`, `app/llms.txt`, `app/llms-full.txt`, `app/.well-known/security.txt` — generated from the data above, so they never go out of sync.
- `components/chrome.js` — navbar, footer, page shell. `components/sections.js` — home sections (hero timeline, approach sequence). `components/motion.js` — GSAP scroll-reveal (`data-r` on any element fades it up once when it enters the viewport). `components/ui.js` — small Framer Motion helpers (heading reveal, counters).
- Images are WebP (`public/projects`, `public/team`); tech logos stay SVG (vector).
- The site is dark-only. The animation layer is switched on by the `anim` class on `<html>` (set in `app/layout.js`, never for `prefers-reduced-motion`); without it nothing is hidden.
