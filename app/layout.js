import localFont from "next/font/local";
import "./globals.css";
import { Providers, Shell } from "../components/chrome";
import JsonLd from "../components/JsonLd";
import { SITE } from "../lib/site";
import { globalGraph } from "../lib/schema";

/* Self-hosted variable fonts (no Google request at build or runtime → faster, private, works offline) */
const sans = localFont({ src: "./fonts/InstrumentSans.woff2", variable: "--sans", display: "swap", weight: "400 700" });
const serif = localFont({
  src: [{ path: "./fonts/Fraunces.woff2", style: "normal" }, { path: "./fonts/Fraunces-Italic.woff2", style: "italic" }],
  variable: "--serif", display: "swap", weight: "100 900",
});

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.title, template: "%s | Nonentity" },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: SITE.keywords,
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  category: "technology",
  alternates: { types: { "application/rss+xml": [{ url: "/feed.xml", title: "Nonentity Blog" }] } },
  openGraph: { type: "website", siteName: SITE.name, locale: SITE.locale, title: SITE.title, description: SITE.description, url: "/" },
  twitter: { card: "summary_large_image", title: SITE.title, description: SITE.description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  formatDetection: { email: false, address: false, telephone: false },
  verification: { google: SITE.verification.google || undefined, other: SITE.verification.bing ? { "msvalidate.01": SITE.verification.bing } : undefined },
  other: { "geo.region": "IN-MP", "geo.placename": "Khandwa, Madhya Pradesh, India" },
};

export const viewport = {
  width: "device-width", initialScale: 1, colorScheme: "dark light",
  themeColor: [{ media: "(prefers-color-scheme: dark)", color: "#0a0706" }, { media: "(prefers-color-scheme: light)", color: "#fbf6f3" }],
};

/* Runs before first paint: applies the saved theme (default "dark"; change DEFAULT to "system" to follow the visitor's OS)
   and marks returning sessions so the intro never flashes. */
const DEFAULT_THEME = "dark";
const themeScript = `(function(){try{var d=document.documentElement,t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t='${DEFAULT_THEME}'==='system'?(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'):'${DEFAULT_THEME}'}d.dataset.theme=t;d.style.colorScheme=t;if(sessionStorage.getItem('pre'))d.classList.add('pre-seen')}catch(e){}})();`;

export default function RootLayout({ children }) {
  return (
    <html lang={SITE.lang} data-theme="dark" suppressHydrationWarning className={`${sans.variable} ${serif.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {/* without JS nothing may stay hidden behind the intro / entrance animations */}
        <noscript><style>{`.pre{display:none!important}html [style*="opacity:0"],html [style*="transform"]{opacity:1!important;transform:none!important}`}</style></noscript>
      </head>
      <body>
        <Providers><Shell>{children}</Shell></Providers>
        <JsonLd data={globalGraph()} />
      </body>
    </html>
  );
}
