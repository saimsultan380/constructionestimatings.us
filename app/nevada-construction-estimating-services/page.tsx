import type { Metadata } from "next";
import { nevada } from "@/content/nevada";
import { NevadaView } from "@/components/sections/nevada/NevadaView";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl, siteName } from "@/lib/site";

const path = nevada.seo.path;

export const metadata: Metadata = pageMetadata({
  title: nevada.seo.title,
  description: nevada.seo.description,
  path,
  absoluteTitle: true,
});

export default function NevadaConstructionEstimatingPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Areas", path: "/texas-construction-estimating-services/" },
          { name: "Nevada", path },
        ]}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Construction Estimating Services Nevada",
          serviceType: "Construction estimating and takeoff for Nevada projects",
          url: absoluteUrl(path),
          description: nevada.seo.description,
          areaServed: {
            "@type": "State",
            name: "Nevada",
          },
          provider: {
            "@type": "Organization",
            name: siteName,
            url: absoluteUrl("/"),
          },
        }}
      />
      <NevadaView />
    </>
  );
}
