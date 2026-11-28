import JsonLd from "../../components/JsonLd";
import { BlogIndex } from "../../components/pages";
import { blogGraph } from "../../lib/schema";
import { OG_DEFAULT } from "../../lib/site";

const title = "Blog — SaaS Architecture, Spring Boot & Product Development";
const description = "Engineering notes from Nonentity: multi-tenant SaaS for education, scalable Spring Boot applications and our idea-to-product development workflow.";
export const metadata = { title, description, alternates: { canonical: "/blog" }, openGraph: { url: "/blog", title, description, images: [OG_DEFAULT] }, twitter: { card: "summary_large_image", title, description, images: [OG_DEFAULT.url] } };

export default function Page() {
  return (<><JsonLd data={blogGraph()} /><BlogIndex /></>);
}
