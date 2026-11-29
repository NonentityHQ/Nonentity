import { notFound } from "next/navigation";
import JsonLd from "../../../components/JsonLd";
import { FounderPage } from "../../../components/pages";
import { TEAM } from "../../../lib/data";
import { founderGraph } from "../../../lib/schema";
import { OG_DEFAULT } from "../../../lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => TEAM.map((t) => ({ slug: t.slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const f = TEAM.find((x) => x.slug === slug);
  if (!f) return {};
  const title = `${f.n} — ${f.r} at Nonentity`;
  return {
    title: { absolute: title }, description: f.d,
    alternates: { canonical: `/team/${f.slug}` },
    openGraph: { type: "profile", url: `/team/${f.slug}`, title, description: f.d, images: [OG_DEFAULT] },
    twitter: { card: "summary_large_image", title, description: f.d, images: [OG_DEFAULT.url] },
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const f = TEAM.find((x) => x.slug === slug);
  if (!f) notFound();
  return (<><JsonLd data={founderGraph(f)} /><FounderPage slug={slug} /></>);
}
