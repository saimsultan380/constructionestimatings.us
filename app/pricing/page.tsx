import type { Metadata } from "next";
import { pricing } from "@/content/pricing";
import { PricingView } from "@/components/sections/pricing/PricingView";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl, siteName } from "@/lib/site";

const path = pricing.seo.path;

export const metadata: Metadata = pageMetadata({
  title: pricing.seo.title,
  description: pricing.seo.description,
  path,
  absoluteTitle: true,
});

export default function PricingPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Pricing", path },
        ]}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: pricing.seo.title,
          description: pricing.seo.description,
          url: absoluteUrl(path),
          publisher: {
            "@type": "Organization",
            name: siteName,
            url: absoluteUrl("/"),
          },
        }}
      />
      <PricingView />
    </>
  );
}
