# Nonentity — Next.js + Framer Motion + Lenis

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
- `components/chrome.js` — navbar, footer, theme switch (circular reveal), intro. `components/ui.js` — motion primitives.
- Images are WebP (`public/projects`, `public/team`); tech logos stay SVG (vector).
- Theme default is dark; set `DEFAULT_THEME = "system"` in `app/layout.js` to follow the visitor's OS.
