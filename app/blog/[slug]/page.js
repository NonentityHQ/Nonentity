import { notFound } from "next/navigation";
import JsonLd from "../../../components/JsonLd";
import { Article } from "../../../components/pages";
import { POSTS, getPost } from "../../../lib/posts";
import { postGraph } from "../../../lib/schema";
import { OG_DEFAULT } from "../../../lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => POSTS.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  return {
    title: p.title, description: p.description, keywords: p.tags,
    alternates: { canonical: `/blog/${p.slug}` },
    openGraph: { type: "article", url: `/blog/${p.slug}`, title: p.title, description: p.description, publishedTime: p.date, modifiedTime: p.modified || p.date, authors: ["Nonentity"], tags: p.tags, images: [OG_DEFAULT] },
    twitter: { card: "summary_large_image", title: p.title, description: p.description, images: [OG_DEFAULT.url] },
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();
  return (<><JsonLd data={postGraph(p)} /><Article slug={slug} /></>);
}
