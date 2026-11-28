import type { Metadata } from "next";
import { alabama } from "@/content/alabama";
import { AlabamaView } from "@/components/sections/alabama/AlabamaView";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl, siteName } from "@/lib/site";

const path = alabama.seo.path;

export const metadata: Metadata = pageMetadata({
  title: alabama.seo.title,
  description: alabama.seo.description,
  path,
  absoluteTitle: true,
});

export default function AlabamaConstructionEstimatingPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Areas", path: "/texas-construction-estimating-services/" },
          { name: "Alabama", path },
        ]}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Construction Estimating Services Alabama",
          serviceType: "Construction estimating and takeoff for Alabama projects",
          url: absoluteUrl(path),
          description: alabama.seo.description,
          areaServed: {
            "@type": "State",
            name: "Alabama",
          },
          provider: {
            "@type": "Organization",
            name: siteName,
            url: absoluteUrl("/"),
          },
        }}
      />
      <AlabamaView />
    </>
  );
}
