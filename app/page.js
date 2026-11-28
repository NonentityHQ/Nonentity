import JsonLd from "../components/JsonLd";
import { Hero, Stats, Work, Services, Approach, Team, Tech, Reviews, Blog, Faq, Contact } from "../components/sections";
import { SITE, OG_DEFAULT } from "../lib/site";
import { homeGraph } from "../lib/schema";

export const metadata = {
  title: { absolute: SITE.title },
  description: SITE.description,
  alternates: { canonical: "/" },
  openGraph: { url: "/", title: SITE.title, description: SITE.description, images: [OG_DEFAULT] },
};

export default function Page() {
  return (
    <>
      <JsonLd data={homeGraph()} />
      <Hero /><Stats /><Work /><Services /><Approach /><Team /><Tech /><Reviews /><Blog /><Faq /><Contact />
    </>
  );
}
