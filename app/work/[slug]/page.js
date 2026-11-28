import { notFound } from "next/navigation";
import JsonLd from "../../../components/JsonLd";
import { CaseStudy } from "../../../components/pages";
import { PROJECTS } from "../../../lib/data";
import { caseGraph } from "../../../lib/schema";
import { abs, OG_DEFAULT } from "../../../lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => PROJECTS.map((p) => ({ slug: p.id }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = PROJECTS.find((x) => x.id === slug);
  if (!p) return {};
  const images = p.hero ? [{ url: abs(p.hero), width: p.size.hero[0], height: p.size.hero[1], alt: `${p.n} website preview` }] : [OG_DEFAULT];
  return {
    title: { absolute: p.metaTitle }, description: p.metaDesc, keywords: [...p.kw, p.n, "Nonentity"],
    alternates: { canonical: `/work/${p.id}` },
    openGraph: { type: "article", url: `/work/${p.id}`, title: p.metaTitle, description: p.metaDesc, images },
    twitter: { card: "summary_large_image", title: p.metaTitle, description: p.metaDesc, images: [images[0].url] },
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const p = PROJECTS.find((x) => x.id === slug);
  if (!p) notFound();
  return (<><JsonLd data={caseGraph(p)} /><CaseStudy slug={slug} /></>);
}
