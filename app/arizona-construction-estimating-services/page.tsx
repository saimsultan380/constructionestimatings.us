import type { Metadata } from "next";
import { arizona } from "@/content/arizona";
import { ArizonaView } from "@/components/sections/arizona/ArizonaView";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl, siteName } from "@/lib/site";

const path = arizona.seo.path;

export const metadata: Metadata = pageMetadata({
  title: arizona.seo.title,
  description: arizona.seo.description,
  path,
  absoluteTitle: true,
});

export default function ArizonaConstructionEstimatingPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Areas", path: "/texas-construction-estimating-services/" },
          { name: "Arizona", path },
        ]}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Construction Estimating Services Arizona",
          serviceType: "Construction estimating and takeoff for Arizona projects",
          url: absoluteUrl(path),
          description: arizona.seo.description,
          areaServed: {
            "@type": "State",
            name: "Arizona",
          },
          provider: {
            "@type": "Organization",
            name: siteName,
            url: absoluteUrl("/"),
          },
        }}
      />
      <ArizonaView />
    </>
  );
}
