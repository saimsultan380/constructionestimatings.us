import Image from "next/image";
import Link from "next/link";
import { blogPosts } from "@/content/blog";
import { bowlingAlley } from "@/content/bowling-alley";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { UploadForm } from "@/components/sections/UploadForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { BowlingAlleyFaq } from "@/components/sections/bowling-alley/BowlingAlleyFaq";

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

export function BowlingAlleyView() {
  const post = blogPosts.find((p) => p.slug === "how-much-does-it-cost-to-build-a-bowling-alley");

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: bowlingAlley.faq.items.map((item) => ({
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
              <span className="text-ink-soft">{post?.readTime ?? "10 min read"}</span>
            </div>

            <h1 className="mt-3 font-heading text-[34px] font-semibold leading-[1.15] text-ink lg:text-[48px]">
              {bowlingAlley.hero.title}
            </h1>

            {bowlingAlley.hero.paragraphs.map((paragraph) => (
              <p key={paragraph} className={body}>
                {paragraph}
              </p>
            ))}

            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="#upload">{bowlingAlley.hero.primaryCta}</Button>
              <Button href="#cost-tables" variant="secondary">
                {bowlingAlley.hero.secondaryCta}
              </Button>
            </div>
            <p className="mt-3 max-w-[54ch] text-sm text-ink-soft">{bowlingAlley.hero.note}</p>

            <dl className="mt-8 grid overflow-hidden rounded-xl border border-line bg-surface sm:grid-cols-2">
              {bowlingAlley.hero.stats.map((stat) => (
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
                  <span className="font-heading text-base font-semibold text-ink">Bowling Alley Cost Guide</span>
                  <span className="mt-2 text-xs text-ink-soft">
                    {post?.imagePlaceholderLabel ?? "Featured bowling alley image (upload ready)"}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Section id="cost-tables">
        <h2 className={heading}>{bowlingAlley.projectTypes.title}</h2>
        <p className={body}>{bowlingAlley.projectTypes.intro}</p>
        <DataTable
          caption="Estimated US bowling alley construction costs by project type"
          columns={bowlingAlley.projectTypes.columns}
          rows={bowlingAlley.projectTypes.rows}
        />
        <p className="mt-5 max-w-[68ch] text-sm leading-[1.6] text-ink-soft">{bowlingAlley.projectTypes.note}</p>
      </Section>

      <Section tint>
        <h2 className={heading}>{bowlingAlley.perSquareFoot.title}</h2>
        <p className={body}>{bowlingAlley.perSquareFoot.intro}</p>
        <DataTable
          caption="Commercial bowling alley construction cost per square foot"
          columns={bowlingAlley.perSquareFoot.columns}
          rows={bowlingAlley.perSquareFoot.rows}
        />
        <p className="mt-5 max-w-[68ch] text-sm leading-[1.6] text-ink-soft">{bowlingAlley.perSquareFoot.note}</p>
      </Section>

      <Section>
        <h2 className={heading}>{bowlingAlley.costBreakdown.title}</h2>
        <p className={body}>{bowlingAlley.costBreakdown.intro}</p>
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {bowlingAlley.costBreakdown.items.map((item) => (
            <div key={item.num} className="rounded-xl border border-line bg-surface-tint p-6">
              <span className="font-heading text-sm font-semibold tracking-wider text-brand-strong">
                COMPONENT 0{item.num}
              </span>
              <h3 className="mt-1.5 font-heading text-lg font-semibold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-[1.6] text-ink-soft">{item.body}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 max-w-[68ch] text-sm leading-[1.6] text-ink-soft">
          Explore trade-level takeoff workflows for{" "}
          <Link href="/concrete-estimating-services/" className="font-semibold text-brand underline underline-offset-4 hover:text-ink">
            concrete estimating services
          </Link>
          ,{" "}
          <Link href="/mep-estimating-services/" className="font-semibold text-brand underline underline-offset-4 hover:text-ink">
            MEP estimating services
          </Link>
          , and{" "}
          <Link href="/commercial-estimating-service/" className="font-semibold text-brand underline underline-offset-4 hover:text-ink">
            commercial estimating services
          </Link>
          .
        </p>
      </Section>

      <Section tint>
        <h2 className={heading}>{bowlingAlley.laneAndEquipment.title}</h2>
        <p className={body}>{bowlingAlley.laneAndEquipment.intro}</p>
        <div className="mt-6 grid gap-8 lg:grid-cols-2">
          <DataTable
            caption="Estimated bowling lane cost by configuration"
            columns={bowlingAlley.laneAndEquipment.laneColumns}
            rows={bowlingAlley.laneAndEquipment.laneRows}
          />
          <DataTable
            caption="Bowling equipment installation cost items"
            columns={bowlingAlley.laneAndEquipment.equipColumns}
            rows={bowlingAlley.laneAndEquipment.equipRows}
          />
        </div>
        <p className="mt-5 max-w-[68ch] text-sm leading-[1.6] text-ink-soft">{bowlingAlley.laneAndEquipment.note}</p>
      </Section>

      <Section>
        <h2 className={heading}>{bowlingAlley.dimensions.title}</h2>
        <p className={body}>{bowlingAlley.dimensions.intro}</p>
        <DataTable
          caption="Standard ten-pin bowling lane dimensions and USBC clearance"
          columns={bowlingAlley.dimensions.columns}
          rows={bowlingAlley.dimensions.rows}
        />
        <p className="mt-5 max-w-[68ch] text-sm leading-[1.6] text-ink-soft">{bowlingAlley.dimensions.note}</p>
      </Section>

      <Section tint>
        <h2 className={heading}>{bowlingAlley.homeBowling.title}</h2>
        <p className={body}>{bowlingAlley.homeBowling.intro}</p>
        <div className="mt-6 grid items-start gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <DataTable
            caption="Home and mini bowling alley pricing ranges"
            columns={bowlingAlley.homeBowling.columns}
            rows={bowlingAlley.homeBowling.rows}
          />
          <div className="rounded-xl border border-line bg-surface p-6">
            <h3 className="font-heading text-lg font-semibold text-ink">What Affects In-Home Bowling Costs</h3>
            <ul className="mt-4 space-y-2.5">
              {bowlingAlley.homeBowling.factors.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm leading-[1.6] text-ink-soft">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 border-t border-line pt-4 text-xs leading-[1.6] text-ink-soft">
              Planning a basement or luxury home lane? See our{" "}
              <Link href="/residential-estimating-services/" className="font-semibold text-brand underline underline-offset-4 hover:text-ink">
                residential estimating services
              </Link>
              .
            </p>
          </div>
        </div>
      </Section>

      <Section>
        <h2 className={heading}>{bowlingAlley.commercialCenter.title}</h2>
        <p className={body}>{bowlingAlley.commercialCenter.intro}</p>
        <DataTable
          caption="Preliminary commercial bowling center budgets by lane count"
          columns={bowlingAlley.commercialCenter.sizeColumns}
          rows={bowlingAlley.commercialCenter.sizeRows}
        />
        <DataTable
          caption="Sample 15,000 sq ft 12-lane bowling center conversion estimate"
          columns={bowlingAlley.commercialCenter.sampleColumns}
          rows={bowlingAlley.commercialCenter.sampleRows}
        />
        <p className="mt-5 max-w-[68ch] text-sm leading-[1.6] text-ink-soft">{bowlingAlley.commercialCenter.note}</p>
      </Section>

      <Section tint>
        <h2 className={heading}>{bowlingAlley.startupAndRegions.title}</h2>
        <div className="mt-6 grid gap-8 lg:grid-cols-2">
          <DataTable
            caption="Additional startup capital allowances for opening a bowling center"
            columns={bowlingAlley.startupAndRegions.startupColumns}
            rows={bowlingAlley.startupAndRegions.startupRows}
          />
          <DataTable
            caption="Indicative planning and construction duration"
            columns={bowlingAlley.startupAndRegions.timelineColumns}
            rows={bowlingAlley.startupAndRegions.timelineRows}
          />
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {bowlingAlley.startupAndRegions.regions.map((region) => (
            <div key={region.title} className="rounded-xl border border-line bg-surface p-6">
              <h3 className="font-heading text-xl font-semibold text-ink">{region.title}</h3>
              <p className="mt-2 text-sm leading-[1.6] text-ink-soft">{region.body}</p>
              {"href" in region && region.href && (
                <Link
                  href={region.href}
                  className="mt-3 inline-block text-sm font-semibold text-brand underline underline-offset-4 hover:text-ink"
                >
                  Explore {region.linkLabel}
                </Link>
              )}
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-xl border border-line bg-surface p-6">
          <h3 className="font-heading text-xl font-semibold text-ink">How to Reduce Bowling Alley Construction Costs</h3>
          <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {bowlingAlley.startupAndRegions.reduceCosts.map((tip) => (
              <li key={tip} className="flex items-start gap-2.5 text-sm leading-[1.6] text-ink-soft">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 border-t border-line pt-4 text-sm text-ink-soft">
            Need quantity-only material counts before bidding? Review our{" "}
            <Link href="/construction-takeoff-services/" className="font-semibold text-brand underline underline-offset-4 hover:text-ink">
              construction takeoff services
            </Link>
            .
          </p>
        </div>
      </Section>

      <Section>
        <h2 className={heading}>{bowlingAlley.faq.title}</h2>
        <div className="mt-8">
          <BowlingAlleyFaq />
        </div>
      </Section>

      <Section tint id="upload">
        <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className={heading}>{bowlingAlley.finalCta.title}</h2>
            <p className={body}>{bowlingAlley.finalCta.body}</p>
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
