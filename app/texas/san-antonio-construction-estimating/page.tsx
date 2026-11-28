import type { Metadata } from "next";
import { cityBySlug } from "@/content/cities";
import { CityView } from "@/components/sections/area/CityView";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl, siteName } from "@/lib/site";

const page = cityBySlug["texas/san-antonio-construction-estimating"];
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
          { name: "San Antonio", path },
        ]}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: page.title,
          serviceType: "San Antonio construction estimating",
          url: absoluteUrl(path),
          description: page.description,
          areaServed: { "@type": "City", name: "San Antonio" },
          provider: { "@type": "Organization", name: siteName, url: absoluteUrl("/") },
        }}
      />
      <CityView page={page} />
    </>
  );
}
