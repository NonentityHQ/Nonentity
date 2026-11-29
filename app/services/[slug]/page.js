import { notFound } from "next/navigation";
import JsonLd from "../../../components/JsonLd";
import { ServicePage } from "../../../components/pages";
import { SERVICE_PAGES } from "../../../lib/data";
import { serviceGraph } from "../../../lib/schema";
import { OG_DEFAULT } from "../../../lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => SERVICE_PAGES.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = SERVICE_PAGES.find((x) => x.slug === slug);
  if (!s) return {};
  const title = `${s.n} — Nonentity`;
  const description = `${s.tag} ${s.d}`;
  return {
    title: { absolute: title }, description,
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: { type: "website", url: `/services/${s.slug}`, title, description, images: [OG_DEFAULT] },
    twitter: { card: "summary_large_image", title, description, images: [OG_DEFAULT.url] },
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const s = SERVICE_PAGES.find((x) => x.slug === slug);
  if (!s) notFound();
  return (<><JsonLd data={serviceGraph(s)} /><ServicePage slug={slug} /></>);
}
