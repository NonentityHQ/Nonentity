import JsonLd from "../../components/JsonLd";
import { WorkIndex } from "../../components/pages";
import { workGraph } from "../../lib/schema";
import { OG_DEFAULT } from "../../lib/site";

const title = "Our Work — SaaS, EdTech & AI Products Built by Nonentity";
const description = "Case studies: Campusinit school management software, Persona English learning platform, Empirical Shiksha Abhiyan and ShadowSpeak 2.0 — built by Nonentity in India.";
export const metadata = { title, description, alternates: { canonical: "/work" }, openGraph: { url: "/work", title, description, images: [OG_DEFAULT] }, twitter: { card: "summary_large_image", title, description, images: [OG_DEFAULT.url] } };

export default function Page() {
  return (<><JsonLd data={workGraph()} /><WorkIndex /></>);
}
