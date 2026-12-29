import type { Metadata } from "next";
import { blogPosts } from "@/content/blog";
import { GaragePostView } from "@/components/sections/blog/GaragePostView";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl, siteName } from "@/lib/site";

const post = blogPosts[0];

export const metadata: Metadata = pageMetadata({
  title: post.seoTitle,
  description: post.seoDescription,
  path: post.href,
  absoluteTitle: true,
});

export default function CostToBuildAGaragePage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.seoDescription,
    datePublished: post.publishedAt,
    url: absoluteUrl(post.href),
    author: { "@type": "Organization", name: siteName, url: absoluteUrl("/") },
    publisher: { "@type": "Organization", name: siteName, url: absoluteUrl("/") },
  };

  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog/" },
          { name: "Cost to Build a Garage", path: "/cost-to-build-a-garage/" },
        ]}
      />
      <JsonLd data={articleSchema} />
      <GaragePostView />
    </>
  );
}
