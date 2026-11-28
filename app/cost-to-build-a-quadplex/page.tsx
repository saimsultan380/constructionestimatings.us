import type { Metadata } from "next";
import { quadplex } from "@/content/quadplex";
import { QuadplexView } from "@/components/sections/quadplex/QuadplexView";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl, siteName } from "@/lib/site";

const path = quadplex.seo.path;

export const metadata: Metadata = pageMetadata({
  title: quadplex.seo.title,
  description: quadplex.seo.description,
  path,
  absoluteTitle: true,
});

export default function QuadplexCostPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Residential Estimating", path: "/residential-estimating-services/" },
          { name: "Cost to Build a Quadplex", path },
        ]}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: quadplex.seo.title,
          description: quadplex.seo.description,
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
      <QuadplexView />
    </>
  );
}
