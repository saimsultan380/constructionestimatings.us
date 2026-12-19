import Link from "next/link";
import { flooring } from "@/content/flooring";
import { Button } from "@/components/ui/Button";
import { FramedImage } from "@/components/ui/FramedImage";
import { Section } from "@/components/ui/Section";
import { UsMap } from "@/components/graphics/UsMap";
import { UploadForm } from "@/components/sections/UploadForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { FlooringFaq } from "@/components/sections/flooring/FlooringFaq";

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

export function FlooringView() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: flooring.faq.items.map((item) => ({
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
              {flooring.hero.title}
            </h1>
            <p className={body}>{flooring.hero.body}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="#upload">{flooring.hero.primaryCta}</Button>
              <Button href="#upload" variant="secondary">
                {flooring.hero.secondaryCta}
              </Button>
            </div>
            <p className="mt-3 max-w-[56ch] text-sm text-ink-soft">{flooring.hero.note}</p>
            <dl className="mt-8 grid overflow-hidden rounded-xl border border-line bg-surface sm:grid-cols-2">
              {flooring.hero.stats.map((stat) => (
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
              section="flooring"
              slotId="hero-main"
              brief="Carpet, tile, and wood flooring in rooms under construction"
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
            <h2 className={heading}>{flooring.finishSchedule.title}</h2>
            <p className={body}>{flooring.finishSchedule.lead}</p>
            <p className={body}>
              Whether you need quantity-only{" "}
              <Link href="/construction-takeoff-services/" className="font-medium text-brand-strong underline-offset-2 hover:underline">
                construction takeoff services
              </Link>{" "}
              for distributor bids or full{" "}
              <Link href="/commercial-estimating-service/" className="font-medium text-brand-strong underline-offset-2 hover:underline">
                commercial construction estimating
              </Link>{" "}
              and{" "}
              <Link href="/residential-estimating-services/" className="font-medium text-brand-strong underline-offset-2 hover:underline">
                residential cost estimating
              </Link>{" "}
              support, we keep flooring clearly separated from{" "}
              <Link href="/drywall-estimating-services/" className="font-medium text-brand-strong underline-offset-2 hover:underline">
                drywall
              </Link>{" "}
              and{" "}
              <Link href="/painting-estimating-services/" className="font-medium text-brand-strong underline-offset-2 hover:underline">
                painting
              </Link>{" "}
              finish scopes.
            </p>
          </div>
          <FramedImage
            section="flooring"
            slotId="cover-plans"
            brief="Finish plan sheets marked by room for flooring area takeoff"
            ratio="4 / 3"
            sizes="(min-width: 1024px) 520px, 100vw"
          />
        </div>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.18fr_0.82fr] lg:items-start">
          <div>
            <h2 className={heading}>{flooring.unitsAndMath.title}</h2>
            <p className={body}>{flooring.unitsAndMath.intro}</p>
            <DataTable
              caption={flooring.unitsAndMath.title}
              columns={flooring.unitsAndMath.columns}
              rows={flooring.unitsAndMath.rows}
            />
          </div>
          <aside className="rounded-xl border border-line bg-brand-tint p-6 shadow-[var(--shadow)] lg:sticky lg:top-32">
            <h3 className="font-heading text-lg font-semibold text-brand-strong">{flooring.unitsAndMath.exampleTitle}</h3>
            <p className="mt-3 text-sm leading-6 text-ink">{flooring.unitsAndMath.exampleBody}</p>
          </aside>
        </div>
      </Section>

      <section className="bg-surface px-4 py-2 min-[480px]:px-6">
        <div className="mx-auto flex w-full max-w-[1240px] flex-col items-start gap-4 rounded-xl bg-accent px-6 py-8 md:flex-row md:items-center md:justify-between md:px-8">
          <p className="max-w-[38ch] font-heading text-xl font-semibold leading-snug text-ink lg:text-2xl">
            {flooring.unitsAndMath.prompt}
          </p>
          <Button href="#upload" variant="onYellow">
            {flooring.unitsAndMath.cta}
          </Button>
        </div>
      </section>

      <Section tint>
        <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <h2 className={heading}>{flooring.productAssemblies.title}</h2>
            <p className={body}>{flooring.productAssemblies.intro}</p>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {flooring.productAssemblies.groups.map((g) => (
                <article key={g.heading} className="rounded-xl border border-line bg-surface p-5 shadow-[var(--shadow)]">
                  <h3 className="font-heading text-base font-semibold text-ink">{g.heading}</h3>
                  <p className="mt-2 text-sm leading-6 text-ink-soft">{g.body}</p>
                </article>
              ))}
            </div>
            <p className={body}>
              When specifications call out concrete slab grinding or moisture-vapor barriers, those interfaces tie into{" "}
              <Link href="/concrete-estimating-services/" className="font-medium text-brand-strong underline-offset-2 hover:underline">
                concrete estimating
              </Link>{" "}
              and{" "}
              <Link href="/waterproofing-estimating-services/" className="font-medium text-brand-strong underline-offset-2 hover:underline">
                waterproofing estimating services
              </Link>
              , while doorway thresholds coordinate with{" "}
              <Link href="/openings-estimating-services/" className="font-medium text-brand-strong underline-offset-2 hover:underline">
                openings estimating
              </Link>
              .
            </p>
          </div>
          <FramedImage
            section="flooring"
            slotId="types-main"
            brief="Tile floor, wood plank floor, and carpet in commercial and residential rooms"
            ratio="16 / 10"
            sizes="(min-width: 1024px) 460px, 100vw"
          />
        </div>
        <DataTable
          caption="CSI Division 09 Flooring Sections"
          columns={flooring.productAssemblies.csiColumns}
          rows={flooring.productAssemblies.csiRows}
        />
      </Section>

      <Section>
        <h2 className={heading}>{flooring.takeoffVsEstimateAndSoftware.title}</h2>
        <DataTable
          caption={flooring.takeoffVsEstimateAndSoftware.title}
          columns={flooring.takeoffVsEstimateAndSoftware.columns}
          rows={flooring.takeoffVsEstimateAndSoftware.rows}
        />
        <p className={body}>{flooring.takeoffVsEstimateAndSoftware.softwareNote}</p>
      </Section>

      <Section tint>
        <h2 className={heading}>{flooring.processAndDeliverables.processTitle}</h2>
        <ol className="mt-8 grid gap-6 md:grid-cols-3">
          {flooring.processAndDeliverables.steps.map((s) => (
            <li key={s.title} className="rounded-xl border border-line bg-surface p-6 shadow-[var(--shadow)]">
              <h3 className="font-heading text-lg font-semibold text-ink">{s.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink-soft">{s.body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-14 grid items-start gap-10 lg:grid-cols-2">
          <div>
            <h2 className={heading}>{flooring.processAndDeliverables.sendTitle}</h2>
            <ul className="mt-6 list-disc space-y-3 pl-5 text-sm leading-6 text-ink-soft">
              {flooring.processAndDeliverables.sendItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={heading}>{flooring.processAndDeliverables.receiveTitle}</h2>
            <dl className="mt-6 border-t border-line">
              {flooring.processAndDeliverables.receiveItems.map((item) => (
                <div key={item.title} className="border-b border-line py-3">
                  <dt className="font-semibold text-ink">{item.title}</dt>
                  <dd className="mt-1 text-sm text-ink-soft">{item.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className={heading}>{flooring.pricingAndCoverage.pricingTitle}</h2>
            <p className={body}>
              Every flooring takeoff begins with a free quote before work starts. See our{" "}
              <Link href="/pricing/" className="font-medium text-brand-strong underline-offset-2 hover:underline">
                estimating pricing and monthly plans
              </Link>{" "}
              for single-project or recurring bid coverage.
            </p>
            <DataTable
              caption={flooring.pricingAndCoverage.pricingTitle}
              columns={flooring.pricingAndCoverage.columns}
              rows={flooring.pricingAndCoverage.rows}
            />
            <p className="mt-5 text-sm leading-6 text-ink-soft">{flooring.pricingAndCoverage.coverageNote}</p>
          </div>
          <UsMap />
        </div>
      </Section>

      <Section tint>
        <h2 className={heading}>{flooring.faq.title}</h2>
        <div className="mt-8">
          <FlooringFaq />
        </div>
      </Section>

      <Section id="upload">
        <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className={heading}>{flooring.finalCta.title}</h2>
            <p className={body}>{flooring.finalCta.body}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="#upload">{flooring.finalCta.primaryCta}</Button>
              <Button href="#upload" variant="secondary">
                {flooring.finalCta.secondaryCta}
              </Button>
            </div>
            <p className="mt-3 text-sm text-ink-soft">{flooring.finalCta.note}</p>
          </div>
          <UploadForm />
        </div>
      </Section>
    </>
  );
}
