import type { Metadata } from "next";
import { ohio } from "@/content/ohio";
import { OhioView } from "@/components/sections/ohio/OhioView";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl, siteName } from "@/lib/site";

const path = ohio.seo.path;

export const metadata: Metadata = pageMetadata({
  title: ohio.seo.title,
  description: ohio.seo.description,
  path,
  absoluteTitle: true,
});

export default function OhioConstructionEstimatingPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Areas", path: "/texas-construction-estimating-services/" },
          { name: "Ohio", path },
        ]}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Construction Estimating Services Ohio",
          serviceType: "Construction estimating and takeoff for Ohio projects",
          url: absoluteUrl(path),
          description: ohio.seo.description,
          areaServed: {
            "@type": "State",
            name: "Ohio",
          },
          provider: {
            "@type": "Organization",
            name: siteName,
            url: absoluteUrl("/"),
          },
        }}
      />
      <OhioView />
    </>
  );
}
