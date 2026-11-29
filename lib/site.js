/* Single source of truth for everything SEO / GEO related.
   Set NEXT_PUBLIC_SITE_URL in your hosting env (e.g. https://nonentity.dev) — no trailing slash. */
export const SITE = {
  name: "Nonentity",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://nonentity.campusinit.com").replace(/\/+$/, ""),
  email: "nonentity@campusinit.com",
  locale: "en_IN",
  lang: "en-IN",
  title: "Nonentity | Software Studio for SaaS, AI & Automation in India",
  description:
    "Independent software studio in Khandwa, India building SaaS products, AI systems and automation. Makers of Campusinit, a WhatsApp-first school management software.",
  tagline: "Engineering digital products that create real impact.",
  keywords: [
    "software development company India",
    "custom software development",
    "SaaS product development",
    "AI automation services",
    "AI agents development",
    "school management software",
    "WhatsApp school ERP",
    "campus management system",
    "EdTech software development",
    "Spring Boot development",
    "React and Next.js development",
    "software company in Khandwa",
    "software company Madhya Pradesh",
    "Nonentity",
    "Campusinit",
    "Persona English",
    "Empirical Shiksha Abhiyan",
  ],
  address: { locality: "Khandwa", region: "Madhya Pradesh", country: "IN" },
  /* optional company profiles — only filled ones are rendered / put in schema.sameAs */
  socials: { github: "", linkedin: "", youtube: "", instagram: "", x: "" },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION || "",
    bing: process.env.NEXT_PUBLIC_BING_VERIFICATION || "",
  },
};

export const abs = (path = "/") => `${SITE.url}${path.startsWith("/") ? path : `/${path}`}`;

/* Real product domains (https) */
export const PRODUCT_SITES = [
  { name: "Campusinit", host: "campusinit.com", url: "https://campusinit.com" },
  { name: "Persona English", host: "personaenglish.in", url: "https://personaenglish.in" },
  { name: "Empirical Shiksha Abhiyan", host: "empiricalshikshaabhiyan.org", url: "https://empiricalshikshaabhiyan.org" },
];

/* default social-share image (1200×630). Nested pages that set their own openGraph must repeat it explicitly. */
export const OG_DEFAULT = { url: abs("/opengraph-image.png"), width: 1200, height: 630, alt: "Nonentity — software studio for SaaS, AI and automation" };
