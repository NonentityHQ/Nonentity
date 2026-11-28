import { SITE, abs } from "../../../lib/site";

export const dynamic = "force-static";

export function GET() {
  const expires = new Date(Date.now() + 360 * 24 * 3600 * 1000).toISOString();
  const body = `Contact: mailto:${SITE.email}\nExpires: ${expires}\nPreferred-Languages: en, hi\nCanonical: ${abs("/.well-known/security.txt")}\n`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
