import Link from "next/link";
import { demolition } from "@/content/demolition";
import { Button } from "@/components/ui/Button";
import { FramedImage } from "@/components/ui/FramedImage";
import { Section } from "@/components/ui/Section";
import { UsMap } from "@/components/graphics/UsMap";
import { UploadForm } from "@/components/sections/UploadForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { DemolitionFaq } from "@/components/sections/demolition/DemolitionFaq";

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
        <table className="w-full min-w-[680px] border-collapse text-left text-sm">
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
              <tr key={row[0]} className="border-b border-line last:border-b-0">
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

export function DemolitionView() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: demolition.faq.items.map((item) => ({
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
            <h1 className="font-heading text-[36px] font-semibold leading-[1.15] text-ink lg:text-[52px]">
              {demolition.hero.title}
            </h1>
            <p className={body}>{demolition.hero.body}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="#upload">{demolition.hero.primaryCta}</Button>
              <Button href="#upload" variant="secondary">
                {demolition.hero.secondaryCta}
              </Button>
            </div>
            <p className="mt-3 max-w-[56ch] text-sm text-ink-soft">{demolition.hero.note}</p>
            <dl className="mt-8 grid overflow-hidden rounded-xl border border-line bg-surface sm:grid-cols-2">
              {demolition.hero.stats.map((stat) => (
                <div
                  key={stat.value}
                  className="border-b border-line px-4 py-4 last:border-b-0 sm:[&:nth-child(odd)]:border-r sm:[&:nth-last-child(-n+2)]:border-b-0"
                >
                  <dt className="font-heading text-2xl font-semibold tabular text-ink">{stat.value}</dt>
                  <dd className="mt-1 text-sm text-ink-soft">{stat.label}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="blueprint-grid p-4 lg:p-6">
            <FramedImage
              section="demolition"
              slotId="hero-main"
              brief="Selective demolition site with debris and heavy equipment"
              ratio="4 / 3"
              priority
              sizes="(min-width: 1024px) 480px, 100vw"
            />
          </div>
        </div>
      </section>

      <Section tint>
        <div className="grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className={heading}>{demolition.overview.title}</h2>
            <p className={body}>{demolition.overview.lead}</p>
            <p className={body}>
              Need quantity-only{" "}
              <Link href="/construction-takeoff-services/" className="font-medium text-brand-strong underline-offset-2 hover:underline">
                construction takeoff services
              </Link>{" "}
              to price dumpsters and haul-off, or a full removal budget tied into{" "}
              <Link href="/renovation-estimating-services/" className="font-medium text-brand-strong underline-offset-2 hover:underline">
                renovation estimating
              </Link>{" "}
              and{" "}
              <Link href="/sitework-estimating-services/" className="font-medium text-brand-strong underline-offset-2 hover:underline">
                sitework estimating services
              </Link>
              ? We separate tear-out from new construction cleanly.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {demolition.overview.categories.map((item) => (
                <li key={item} className="rounded-lg border border-line bg-surface px-3 py-2 text-sm font-medium text-ink">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <FramedImage
            section="demolition"
            slotId="cover-plans"
            brief="Demolition and existing-condition plan sheets for takeoff"
            ratio="4 / 3"
            sizes="(min-width: 1024px) 520px, 100vw"
          />
        </div>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.18fr_0.82fr] lg:items-start">
          <div>
            <h2 className={heading}>{demolition.selectiveVsStructural.title}</h2>
            <p className={body}>{demolition.selectiveVsStructural.intro}</p>
            <DataTable
              caption={demolition.selectiveVsStructural.title}
              columns={demolition.selectiveVsStructural.columns}
              rows={demolition.selectiveVsStructural.rows}
            />
            <p className={body}>
              When removals involve heavy foundations, structural frames, or interior partitions, we keep tear-out quantities separate from replacement{" "}
              <Link href="/concrete-estimating-services/" className="font-medium text-brand-strong underline-offset-2 hover:underline">
                concrete
              </Link>
              ,{" "}
              <Link href="/masonry-estimating-services/" className="font-medium text-brand-strong underline-offset-2 hover:underline">
                masonry
              </Link>
              ,{" "}
              <Link href="/structural-steel-estimating-services/" className="font-medium text-brand-strong underline-offset-2 hover:underline">
                structural steel
              </Link>
              ,{" "}
              <Link href="/roofing-estimating-services/" className="font-medium text-brand-strong underline-offset-2 hover:underline">
                roofing
              </Link>
              , and{" "}
              <Link href="/drywall-estimating-services/" className="font-medium text-brand-strong underline-offset-2 hover:underline">
                drywall estimating
              </Link>
              .
            </p>
          </div>
          <aside className="rounded-xl border border-line bg-brand-tint p-6 shadow-[var(--shadow)] lg:sticky lg:top-32">
            <h3 className="font-heading text-lg font-semibold text-brand-strong">{demolition.selectiveVsStructural.exampleTitle}</h3>
            <p className="mt-3 text-sm leading-6 text-ink">{demolition.selectiveVsStructural.exampleBody}</p>
          </aside>
        </div>
      </Section>

      <section className="bg-surface px-4 py-2 min-[480px]:px-6">
        <div className="mx-auto flex w-full max-w-[1240px] flex-col items-start gap-4 rounded-xl bg-accent px-6 py-8 md:flex-row md:items-center md:justify-between md:px-8">
          <p className="max-w-[38ch] font-heading text-xl font-semibold leading-snug text-ink lg:text-2xl">
            {demolition.selectiveVsStructural.prompt}
          </p>
          <Button href="#upload" variant="onYellow">
            {demolition.selectiveVsStructural.cta}
          </Button>
        </div>
      </section>

      <Section tint>
        <h2 className={heading}>{demolition.costsAndRisks.title}</h2>
        <p className={body}>{demolition.costsAndRisks.intro}</p>
        <DataTable
          caption={demolition.costsAndRisks.title}
          columns={demolition.costsAndRisks.columns}
          rows={demolition.costsAndRisks.rows}
        />
        <DataTable
          caption="CSI Division 02 Demolition Sections"
          columns={demolition.costsAndRisks.csiColumns}
          rows={demolition.costsAndRisks.csiRows}
        />
      </Section>

      <Section>
        <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <h2 className={heading}>{demolition.projectTypesAndProcess.projectsTitle}</h2>
            <p className={body}>
              Whether pricing{" "}
              <Link href="/commercial-estimating-service/" className="font-medium text-brand-strong underline-offset-2 hover:underline">
                commercial construction estimating
              </Link>{" "}
              strip-outs or{" "}
              <Link href="/residential-estimating-services/" className="font-medium text-brand-strong underline-offset-2 hover:underline">
                residential cost estimating
              </Link>{" "}
              remodel removals, each workbook groups debris and crew hours by building area.
            </p>
            <div className="mt-8 grid gap-5">
              {demolition.projectTypesAndProcess.projects.map((p) => (
                <article key={p.title} className="rounded-xl border border-line bg-surface p-5 shadow-[var(--shadow)]">
                  <h3 className="font-heading text-base font-semibold text-ink">{p.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-ink-soft">{p.body}</p>
                </article>
              ))}
            </div>
          </div>
          <FramedImage
            section="demolition"
            slotId="types-main"
            brief="Structure demolition with excavator and debris haul-off"
            ratio="16 / 10"
            sizes="(min-width: 1024px) 460px, 100vw"
          />
        </div>

        <h2 className={`mt-14 ${heading}`}>{demolition.projectTypesAndProcess.processTitle}</h2>
        <ol className="mt-8 grid gap-6 md:grid-cols-3">
          {demolition.projectTypesAndProcess.steps.map((s) => (
            <li key={s.title} className="rounded-xl border border-line bg-surface p-6 shadow-[var(--shadow)]">
              <h3 className="font-heading text-lg font-semibold text-ink">{s.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink-soft">{s.body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-14 grid items-start gap-10 lg:grid-cols-2">
          <div>
            <h2 className={heading}>{demolition.projectTypesAndProcess.sendTitle}</h2>
            <ul className="mt-6 list-disc space-y-3 pl-5 text-sm leading-6 text-ink-soft">
              {demolition.projectTypesAndProcess.sendItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={heading}>{demolition.projectTypesAndProcess.receiveTitle}</h2>
            <dl className="mt-6 border-t border-line">
              {demolition.projectTypesAndProcess.receiveItems.map((item) => (
                <div key={item.title} className="border-b border-line py-3">
                  <dt className="font-semibold text-ink">{item.title}</dt>
                  <dd className="mt-1 text-sm text-ink-soft">{item.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Section>

      <Section tint>
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className={heading}>{demolition.pricingAndCoverage.pricingTitle}</h2>
            <p className={body}>
              Every submission starts with a free quote before work begins. Compare options on our{" "}
              <Link href="/pricing/" className="font-medium text-brand-strong underline-offset-2 hover:underline">
                estimating pricing page
              </Link>
              .
            </p>
            <DataTable
              caption={demolition.pricingAndCoverage.pricingTitle}
              columns={demolition.pricingAndCoverage.columns}
              rows={demolition.pricingAndCoverage.rows}
            />
            <p className="mt-5 text-sm leading-6 text-ink-soft">{demolition.pricingAndCoverage.coverageNote}</p>
          </div>
          <UsMap />
        </div>
      </Section>

      <Section>
        <h2 className={heading}>{demolition.faq.title}</h2>
        <div className="mt-8">
          <DemolitionFaq />
        </div>
      </Section>

      <Section tint id="upload">
        <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className={heading}>{demolition.finalCta.title}</h2>
            <p className={body}>{demolition.finalCta.body}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="#upload">{demolition.finalCta.primaryCta}</Button>
              <Button href="#upload" variant="secondary">
                {demolition.finalCta.secondaryCta}
              </Button>
            </div>
            <p className="mt-3 text-sm text-ink-soft">{demolition.finalCta.note}</p>
          </div>
          <UploadForm />
        </div>
      </Section>
    </>
  );
}
