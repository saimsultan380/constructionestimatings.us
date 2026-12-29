import type { Metadata } from "next";
import { blogIndex, blogPosts } from "@/content/blog";
import { BlogIndexView } from "@/components/sections/blog/BlogIndexView";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl, siteName } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: blogIndex.seo.title,
  description: blogIndex.seo.description,
  path: blogIndex.seo.path,
  absoluteTitle: true,
});

export default function BlogPage() {
  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: blogIndex.seo.title,
    description: blogIndex.seo.description,
    url: absoluteUrl(blogIndex.seo.path),
    publisher: { "@type": "Organization", name: siteName, url: absoluteUrl("/") },
    hasPart: blogPosts.map((post) => ({
      "@type": "Article",
      headline: post.title,
      url: absoluteUrl(post.href),
      datePublished: post.publishedAt,
    })),
  };

  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog/" },
        ]}
      />
      <JsonLd data={collectionSchema} />
      <BlogIndexView />
    </>
  );
}
