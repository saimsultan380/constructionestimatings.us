import Image from "next/image";
import Link from "next/link";
import { blogIndex, blogPosts } from "@/content/blog";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { UploadForm } from "@/components/sections/UploadForm";

const heading = "font-heading text-[28px] font-semibold leading-[1.15] text-ink lg:text-[40px]";
const body = "mt-4 max-w-[68ch] text-base leading-[1.6] text-ink-soft lg:text-[17px]";

export function BlogIndexView() {
  return (
    <>
      <section className="border-b border-line bg-brand-tint py-14 md:py-[72px] lg:py-24">
        <div className="mx-auto w-full max-w-[1240px] px-4 min-[480px]:px-6">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-strong">{blogIndex.hero.eyebrow}</p>
          <h1 className="mt-3 max-w-[22ch] font-heading text-[36px] font-semibold leading-[1.15] text-ink lg:text-[52px]">
            {blogIndex.hero.title}
          </h1>
          <p className={body}>{blogIndex.hero.body}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href="#upload">{blogIndex.hero.primaryCta}</Button>
            <Button href="#articles" variant="secondary">
              {blogIndex.hero.secondaryCta}
            </Button>
          </div>
        </div>
      </section>

      <Section id="articles">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className={heading}>Latest Articles & Cost Guides</h2>
            <p className={body}>
              Detailed cost breakdowns and takeoff guides to help you budget and price residential, commercial, and trade bids.
            </p>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <article
              key={post.slug}
              className="flex flex-col overflow-hidden rounded-xl border border-line bg-surface shadow-[var(--shadow)] transition hover:border-brand"
            >
              <Link href={post.href} className="block aspect-[16/9] w-full overflow-hidden border-b border-line bg-surface-tint">
                {post.imageSrc ? (
                  <Image
                    src={post.imageSrc}
                    alt={post.imageAlt}
                    width={640}
                    height={360}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="blueprint-grid flex h-full w-full items-center justify-center p-6 text-center">
                    <span className="rounded-lg border border-line bg-surface/90 px-3.5 py-2 font-heading text-xs font-semibold text-ink-soft">
                      {post.imagePlaceholderLabel}
                    </span>
                  </div>
                )}
              </Link>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-3 text-xs font-semibold text-brand-strong">
                  <span>{post.category}</span>
                  <span aria-hidden="true">/</span>
                  <time dateTime={post.publishedAt} className="text-ink-soft">
                    {post.publishedAt}
                  </time>
                  <span aria-hidden="true">/</span>
                  <span className="text-ink-soft">{post.readTime}</span>
                </div>

                <h3 className="mt-3 font-heading text-xl font-semibold leading-[1.3] text-ink">
                  <Link href={post.href} className="hover:text-brand-strong hover:underline">
                    {post.title}
                  </Link>
                </h3>

                <p className="mt-3 flex-1 text-sm leading-[1.6] text-ink-soft">{post.excerpt}</p>

                <div className="mt-5 border-t border-line pt-4">
                  <Link
                    href={post.href}
                    className="inline-flex items-center text-sm font-semibold text-brand-strong underline underline-offset-4 hover:text-ink"
                  >
                    Read full guide
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section tint id="upload">
        <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className={heading}>Need a Project-Specific Takeoff or Cost Estimate?</h2>
            <p className={body}>
              Cost guides give helpful planning ranges, while real bids require quantities measured from your drawings. Upload your plans for a free quote before work starts, or explore our{" "}
              <Link href="/residential-estimating-services/" className="font-semibold text-brand underline underline-offset-4 hover:text-ink">
                residential estimating services
              </Link>{" "}
              and{" "}
              <Link href="/construction-takeoff-services/" className="font-semibold text-brand underline underline-offset-4 hover:text-ink">
                construction takeoff services
              </Link>
              .
            </p>
          </div>
          <UploadForm />
        </div>
      </Section>
    </>
  );
}
