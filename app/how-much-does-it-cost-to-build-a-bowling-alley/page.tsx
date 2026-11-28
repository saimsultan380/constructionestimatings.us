import type { Metadata } from "next";
import { bowlingAlley } from "@/content/bowling-alley";
import { BowlingAlleyView } from "@/components/sections/bowling-alley/BowlingAlleyView";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl, siteName } from "@/lib/site";

const path = bowlingAlley.seo.path;

export const metadata: Metadata = pageMetadata({
  title: bowlingAlley.seo.title,
  description: bowlingAlley.seo.description,
  path,
  absoluteTitle: true,
});

export default function BowlingAlleyCostPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Commercial Estimating", path: "/commercial-estimating-service/" },
          { name: "Bowling Alley Cost", path },
        ]}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: bowlingAlley.seo.title,
          description: bowlingAlley.seo.description,
          url: absoluteUrl(path),
          author: {
            "@type": "Organization",
            name: siteName,
            url: absoluteUrl("/"),
          },
          publisher: {
            "@type": "Organization",
            name: siteName,
            url: absoluteUrl("/"),
          },
        }}
      />
      <BowlingAlleyView />
    </>
  );
}
