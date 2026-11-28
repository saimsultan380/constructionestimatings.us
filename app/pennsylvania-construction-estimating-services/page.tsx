import type { Metadata } from "next";
import { pennsylvania } from "@/content/pennsylvania";
import { PennsylvaniaView } from "@/components/sections/pennsylvania/PennsylvaniaView";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl, siteName } from "@/lib/site";

const path = pennsylvania.seo.path;

export const metadata: Metadata = pageMetadata({
  title: pennsylvania.seo.title,
  description: pennsylvania.seo.description,
  path,
  absoluteTitle: true,
});

export default function PennsylvaniaConstructionEstimatingPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Areas", path: "/texas-construction-estimating-services/" },
          { name: "Pennsylvania", path },
        ]}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Construction Estimating Services Pennsylvania",
          serviceType: "Construction estimating and takeoff for Pennsylvania projects",
          url: absoluteUrl(path),
          description: pennsylvania.seo.description,
          areaServed: {
            "@type": "State",
            name: "Pennsylvania",
          },
          provider: {
            "@type": "Organization",
            name: siteName,
            url: absoluteUrl("/"),
          },
        }}
      />
      <PennsylvaniaView />
    </>
  );
}
