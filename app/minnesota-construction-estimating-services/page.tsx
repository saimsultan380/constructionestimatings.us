import type { Metadata } from "next";
import { minnesota } from "@/content/minnesota";
import { MinnesotaView } from "@/components/sections/minnesota/MinnesotaView";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl, siteName } from "@/lib/site";

const path = minnesota.seo.path;

export const metadata: Metadata = pageMetadata({
  title: minnesota.seo.title,
  description: minnesota.seo.description,
  path,
  absoluteTitle: true,
});

export default function MinnesotaConstructionEstimatingPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Areas", path: "/texas-construction-estimating-services/" },
          { name: "Minnesota", path },
        ]}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Construction Estimating Services Minnesota",
          serviceType: "Construction estimating and takeoff for Minnesota projects",
          url: absoluteUrl(path),
          description: minnesota.seo.description,
          areaServed: {
            "@type": "State",
            name: "Minnesota",
          },
          provider: {
            "@type": "Organization",
            name: siteName,
            url: absoluteUrl("/"),
          },
        }}
      />
      <MinnesotaView />
    </>
  );
}
