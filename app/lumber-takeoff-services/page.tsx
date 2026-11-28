import type { Metadata } from "next";
import { lumber } from "@/content/lumber";
import { LumberView } from "@/components/sections/lumber/LumberView";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl, siteName } from "@/lib/site";

const path = lumber.seo.path;

export const metadata: Metadata = pageMetadata({
  title: lumber.seo.title,
  description: lumber.seo.description,
  path,
  absoluteTitle: true,
});

export default function LumberTakeoffPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Trades", path: "/framing-estimating-services/" },
          { name: "Lumber Takeoff Services", path },
        ]}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Lumber Takeoff Services",
          serviceType: "Lumber takeoff and wood framing estimating",
          url: absoluteUrl(path),
          description: lumber.seo.description,
          areaServed: "US",
          provider: {
            "@type": "Organization",
            name: siteName,
            url: absoluteUrl("/"),
          },
        }}
      />
      <LumberView />
    </>
  );
}
