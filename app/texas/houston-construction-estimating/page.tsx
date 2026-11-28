import type { Metadata } from "next";
import { cityBySlug } from "@/content/cities";
import { CityView } from "@/components/sections/area/CityView";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl, siteName } from "@/lib/site";

const page = cityBySlug["texas/houston-construction-estimating"];
const path = "/" + page.slug + "/";

export const metadata: Metadata = pageMetadata({
  title: page.title,
  description: page.description,
  path,
  absoluteTitle: true,
});

export default function Page() {
  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Texas", path: page.parentHref },
          { name: "Houston", path },
        ]}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: page.title,
          serviceType: "Houston construction estimating",
          url: absoluteUrl(path),
          description: page.description,
          areaServed: { "@type": "City", name: "Houston" },
          provider: { "@type": "Organization", name: siteName, url: absoluteUrl("/") },
        }}
      />
      <CityView page={page} />
    </>
  );
}
