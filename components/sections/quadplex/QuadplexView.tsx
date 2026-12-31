import Image from "next/image";
import Link from "next/link";
import { blogPosts } from "@/content/blog";
import { quadplex } from "@/content/quadplex";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { UploadForm } from "@/components/sections/UploadForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { QuadplexFaq } from "@/components/sections/quadplex/QuadplexFaq";

const heading = "font-heading text-[28px] font-semibold leading-[1.15] text-ink lg:text-[40px]";
const body = "mt-4 max-w-[68ch] text-base leading-[1.6] text-ink-soft lg:text-[17px]";

function DataTable({
  caption,
  columns,
  rows,
}: {
  caption: string;
  columns: readonly string[];
  rows: readonly (readonly string[])[];
}) {
  return (
    <div className="mt-8 overflow-hidden rounded-xl border border-line shadow-[var(--shadow)]">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
          <caption className="sr-only">{caption}</caption>
          <thead className="bg-surface-tint">
            <tr>
              {columns.map((column) => (
                <th key={column} scope="col" className="border-b border-line px-4 py-3 font-heading text-base font-semibold">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.join("|")} className="border-b border-line last:border-b-0">
                <th scope="row" className="px-4 py-3 align-top font-semibold text-ink">
                  {row[0]}
                </th>
                {row.slice(1).map((cell, index) => (
                  <td key={`${row[0]}-${index}`} className="px-4 py-3 align-top text-ink-soft">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function QuadplexView() {
  const post = blogPosts.find((p) => p.slug === "cost-to-build-a-quadplex");

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: quadplex.faq.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <>
      <JsonLd data={faqSchema} />

      <section className="border-b border-line bg-brand-tint py-14 md:py-[72px] lg:py-24">
        <div className="mx-auto grid w-full max-w-[1240px] items-start gap-10 px-4 min-[480px]:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <div>
            <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-brand-strong">
              <Link href="/blog/" className="hover:underline">
                Blog
              </Link>
              <span aria-hidden="true">/</span>
              <span>{post?.category ?? "Cost Guides"}</span>
              <span aria-hidden="true">/</span>
              <span className="text-ink-soft">{post?.readTime ?? "11 min read"}</span>
            </div>

            <h1 className="mt-3 font-heading text-[34px] font-semibold leading-[1.15] text-ink lg:text-[48px]">
              {quadplex.hero.title}
            </h1>

            {quadplex.hero.paragraphs.map((paragraph) => (
              <p key={paragraph} className={body}>
                {paragraph}
              </p>
            ))}

            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="#upload">{quadplex.hero.primaryCta}</Button>
              <Button href="#cost-tables" variant="secondary">
                {quadplex.hero.secondaryCta}
              </Button>
            </div>
            <p className="mt-3 max-w-[54ch] text-sm text-ink-soft">{quadplex.hero.note}</p>

            <dl className="mt-8 grid overflow-hidden rounded-xl border border-line bg-surface sm:grid-cols-2">
              {quadplex.hero.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="border-b border-line px-4 py-4 last:border-b-0 sm:[&:nth-child(odd)]:border-r sm:[&:nth-last-child(-n+2)]:border-b-0"
                >
                  <dt className="font-heading text-2xl font-semibold tabular text-ink">{stat.value}</dt>
                  <dd className="mt-1 text-sm text-ink-soft">{stat.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="blueprint-grid rounded-xl border border-line p-4 lg:p-6">
            <div className="aspect-[16/9] overflow-hidden rounded-lg border border-line bg-surface-tint">
              {post?.imageSrc ? (
                <Image
                  src={post.imageSrc}
                  alt={post.imageAlt}
                  width={1280}
                  height={720}
                  priority
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center">
                  <span className="font-heading text-base font-semibold text-ink">Quadplex Cost Guide</span>
                  <span className="mt-2 text-xs text-ink-soft">
                    {post?.imagePlaceholderLabel ?? "Featured quadplex construction image (upload ready)"}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Section id="cost-tables">
        <h2 className={heading}>{quadplex.whatIs.title}</h2>
        <div className="mt-4 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            {quadplex.whatIs.paragraphs.map((p) => (
              <p key={p} className={body}>
                {p}
              </p>
            ))}
            <p className="mt-4 max-w-[68ch] text-sm leading-[1.6] text-ink-soft">{quadplex.whatIs.note}</p>
          </div>
          <DataTable
            caption="Estimated quadplex construction cost by finish level"
            columns={quadplex.whatIs.qualityColumns}
            rows={quadplex.whatIs.qualityRows}
          />
        </div>
      </Section>

      <Section tint>
        <h2 className={heading}>{quadplex.perSquareFootAndSize.title}</h2>
        <p className={body}>{quadplex.perSquareFootAndSize.intro}</p>
        <div className="mt-6 grid gap-8 lg:grid-cols-2">
          <DataTable
            caption="Fourplex construction cost per square foot"
            columns={quadplex.perSquareFootAndSize.psfColumns}
            rows={quadplex.perSquareFootAndSize.psfRows}
          />
          <DataTable
            caption="Average cost to build a fourplex per unit"
            columns={quadplex.perSquareFootAndSize.unitColumns}
            rows={quadplex.perSquareFootAndSize.unitRows}
          />
        </div>
        <DataTable
          caption="Fourplex construction cost by gross building size"
          columns={quadplex.perSquareFootAndSize.sizeColumns}
          rows={quadplex.perSquareFootAndSize.sizeRows}
        />
      </Section>

      <Section>
        <h2 className={heading}>{quadplex.tradeBreakdown.title}</h2>
        <p className={body}>{quadplex.tradeBreakdown.intro}</p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {quadplex.tradeBreakdown.items.map((item) => (
            <div key={item.title} className="rounded-xl border border-line bg-surface-tint p-5">
              <h3 className="font-heading text-lg font-semibold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-[1.6] text-ink-soft">{item.body}</p>
              {"href" in item && item.href && (
                <Link
                  href={item.href}
                  className="mt-3 inline-block text-sm font-semibold text-brand underline underline-offset-4 hover:text-ink"
                >
                  Explore {item.linkLabel}
                </Link>
              )}
            </div>
          ))}
        </div>
      </Section>

      <Section tint>
        <h2 className={heading}>{quadplex.sampleEstimate.title}</h2>
        <p className={body}>{quadplex.sampleEstimate.intro}</p>
        <DataTable
          caption="Sample cost estimate for a 4,000 sq ft two-story quadplex"
          columns={quadplex.sampleEstimate.columns}
          rows={quadplex.sampleEstimate.rows}
        />
      </Section>

      <Section>
        <h2 className={heading}>{quadplex.designsAndHardSoft.title}</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {quadplex.designsAndHardSoft.designs.map((design) => (
            <div key={design.title} className="rounded-xl border border-line bg-surface-tint p-5">
              <h3 className="font-heading text-lg font-semibold text-ink">{design.title}</h3>
              <p className="mt-2 text-sm leading-[1.6] text-ink-soft">{design.body}</p>
            </div>
          ))}
        </div>
        <DataTable
          caption="Hard construction costs vs soft development costs"
          columns={quadplex.designsAndHardSoft.hardSoftColumns}
          rows={quadplex.designsAndHardSoft.hardSoftRows}
        />
        <p className="mt-5 max-w-[70ch] text-sm leading-[1.6] text-ink-soft">{quadplex.designsAndHardSoft.regionalNote}</p>
      </Section>

      <Section tint>
        <h2 className={heading}>{quadplex.comparisonAndTimeline.title}</h2>
        <p className={body}>{quadplex.comparisonAndTimeline.intro}</p>
        <DataTable
          caption="Duplex vs triplex vs quadplex construction cost comparison"
          columns={quadplex.comparisonAndTimeline.compColumns}
          rows={quadplex.comparisonAndTimeline.compRows}
        />
        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <DataTable
            caption="Indicative fourplex construction phases and duration"
            columns={quadplex.comparisonAndTimeline.timeColumns}
            rows={quadplex.comparisonAndTimeline.timeRows}
          />
          <DataTable
            caption={quadplex.comparisonAndTimeline.calcTitle}
            columns={quadplex.comparisonAndTimeline.calcColumns}
            rows={quadplex.comparisonAndTimeline.calcRows}
          />
        </div>

        <div className="mt-8 rounded-xl border border-line bg-surface p-6">
          <h3 className="font-heading text-xl font-semibold text-ink">How to Reduce Quadplex Construction Costs</h3>
          <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {quadplex.comparisonAndTimeline.reduceTips.map((tip) => (
              <li key={tip} className="flex items-start gap-2.5 text-sm leading-[1.6] text-ink-soft">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 border-t border-line pt-4 text-sm text-ink-soft">
            Need itemized lumber, concrete, and MEP takeoffs for your fourplex drawings? Explore our{" "}
            <Link href="/residential-estimating-services/" className="font-semibold text-brand underline underline-offset-4 hover:text-ink">
              residential estimating services
            </Link>{" "}
            or{" "}
            <Link href="/construction-takeoff-services/" className="font-semibold text-brand underline underline-offset-4 hover:text-ink">
              construction takeoff services
            </Link>
            .
          </p>
        </div>
      </Section>

      <Section>
        <h2 className={heading}>{quadplex.faq.title}</h2>
        <div className="mt-8">
          <QuadplexFaq />
        </div>
      </Section>

      <Section tint id="upload">
        <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className={heading}>{quadplex.finalCta.title}</h2>
            <p className={body}>{quadplex.finalCta.body}</p>
            <div className="mt-6">
              <Button href="/blog/" variant="secondary">
                Back to All Blog Guides
              </Button>
            </div>
          </div>
          <UploadForm />
        </div>
      </Section>
    </>
  );
}
