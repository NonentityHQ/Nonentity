import { SITE } from "../lib/site";

export default function manifest() {
  return {
    id: "/", name: "Nonentity — Software Studio", short_name: "Nonentity", description: SITE.description,
    start_url: "/", scope: "/", display: "standalone", orientation: "portrait", lang: SITE.lang,
    background_color: "#0a0706", theme_color: "#0a0706", categories: ["business", "productivity", "technology"],
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
