import Link from "next/link";
import { openings } from "@/content/openings";
import { Button } from "@/components/ui/Button";
import { FramedImage } from "@/components/ui/FramedImage";
import { Section } from "@/components/ui/Section";
import { UsMap } from "@/components/graphics/UsMap";
import { UploadForm } from "@/components/sections/UploadForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { OpeningsFaq } from "@/components/sections/openings/OpeningsFaq";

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

export function OpeningsView() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: openings.faq.items.map((item) => ({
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
              {openings.hero.title}
            </h1>
            <p className={body}>{openings.hero.body}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="#upload">{openings.hero.primaryCta}</Button>
              <Button href="#upload" variant="secondary">
                {openings.hero.secondaryCta}
              </Button>
            </div>
            <p className="mt-3 max-w-[56ch] text-sm text-ink-soft">{openings.hero.note}</p>
            <dl className="mt-8 grid overflow-hidden rounded-xl border border-line bg-surface sm:grid-cols-2">
              {openings.hero.stats.map((stat) => (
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
              section="openings"
              slotId="hero-main"
              brief="Commercial door and window openings with frames along a building facade"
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
            <h2 className={heading}>{openings.overview.title}</h2>
            <p className={body}>{openings.overview.lead}</p>
            <p className={body}>
              Whether you need quantity-only{" "}
              <Link href="/construction-takeoff-services/" className="font-medium text-brand-strong underline-offset-2 hover:underline">
                construction takeoff services
              </Link>{" "}
              for distributor quotes or full{" "}
              <Link href="/blueprint-estimating-services/" className="font-medium text-brand-strong underline-offset-2 hover:underline">
                blueprint estimating services
              </Link>{" "}
              from architectural floor plans and elevations, every mark is cross-checked by a second estimator before delivery.
            </p>
          </div>
          <FramedImage
            section="openings"
            slotId="cover-plans"
            brief="Door and window schedule sheets marked for openings takeoff"
            ratio="4 / 3"
            sizes="(min-width: 1024px) 520px, 100vw"
          />
        </div>
      </Section>

      <Section>
        <h2 className={heading}>{openings.takeoffVsEstimate.title}</h2>
        <p className={body}>{openings.takeoffVsEstimate.intro}</p>
        <DataTable
          caption={openings.takeoffVsEstimate.title}
          columns={openings.takeoffVsEstimate.columns}
          rows={openings.takeoffVsEstimate.rows}
        />
      </Section>

      <Section tint>
        <h2 className={heading}>{openings.technicalScope.title}</h2>
        <p className={body}>{openings.technicalScope.intro}</p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {openings.technicalScope.groups.map((g) => (
            <article key={g.heading} className="rounded-xl border border-line bg-surface p-6 shadow-[var(--shadow)]">
              <h3 className="font-heading text-lg font-semibold text-ink">{g.heading}</h3>
              <p className="mt-3 text-sm leading-6 text-ink-soft">{g.body}</p>
            </article>
          ))}
        </div>
        <p className={body}>
          When architectural openings tie into adjacent wall assemblies, hollow-metal frame throat depths and rough opening dimensions coordinate closely with{" "}
          <Link href="/framing-estimating-services/" className="font-medium text-brand-strong underline-offset-2 hover:underline">
            framing estimating
          </Link>
          ,{" "}
          <Link href="/lumber-takeoff-services/" className="font-medium text-brand-strong underline-offset-2 hover:underline">
            lumber takeoff services
          </Link>
          , and{" "}
          <Link href="/drywall-estimating-services/" className="font-medium text-brand-strong underline-offset-2 hover:underline">
            drywall estimating services
          </Link>{" "}
          (which are quantified separately from Division 08 scopes).
        </p>
        <DataTable
          caption="CSI Division 08 Openings Sections"
          columns={openings.technicalScope.csiColumns}
          rows={openings.technicalScope.csiRows}
        />
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.18fr_0.82fr] lg:items-start">
          <div>
            <h2 className={heading}>{openings.unitsAndGaps.title}</h2>
            <p className={body}>{openings.unitsAndGaps.intro}</p>
            <DataTable
              caption={openings.unitsAndGaps.title}
              columns={openings.unitsAndGaps.columns}
              rows={openings.unitsAndGaps.rows}
            />
            <p className="mt-5 max-w-[68ch] text-sm leading-6 text-ink-soft">{openings.unitsAndGaps.gapNote}</p>
          </div>
          <aside className="rounded-xl border border-line bg-brand-tint p-6 shadow-[var(--shadow)] lg:sticky lg:top-32">
            <h3 className="font-heading text-lg font-semibold text-brand-strong">{openings.unitsAndGaps.exampleTitle}</h3>
            <p className="mt-3 text-sm leading-6 text-ink">{openings.unitsAndGaps.exampleBody}</p>
          </aside>
        </div>
      </Section>

      <section className="bg-surface px-4 py-2 min-[480px]:px-6">
        <div className="mx-auto flex w-full max-w-[1240px] flex-col items-start gap-4 rounded-xl bg-accent px-6 py-8 md:flex-row md:items-center md:justify-between md:px-8">
          <p className="max-w-[38ch] font-heading text-xl font-semibold leading-snug text-ink lg:text-2xl">
            {openings.unitsAndGaps.prompt}
          </p>
          <Button href="#upload" variant="onYellow">
            {openings.unitsAndGaps.cta}
          </Button>
        </div>
      </section>

      <Section tint>
        <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <h2 className={heading}>{openings.projectTypes.title}</h2>
            <p className={body}>
              From ground-up{" "}
              <Link href="/commercial-estimating-service/" className="font-medium text-brand-strong underline-offset-2 hover:underline">
                commercial construction estimating services
              </Link>{" "}
              and{" "}
              <Link href="/residential-estimating-services/" className="font-medium text-brand-strong underline-offset-2 hover:underline">
                residential cost estimating services
              </Link>{" "}
              to phased{" "}
              <Link href="/renovation-estimating-services/" className="font-medium text-brand-strong underline-offset-2 hover:underline">
                renovation estimating services
              </Link>
              , we organize every opening count around how your crew bids the project.
            </p>
            <dl className="mt-8 border-t border-line">
              {openings.projectTypes.items.map((item) => (
                <div key={item.title} className="grid gap-2 border-b border-line py-4 lg:grid-cols-[16rem_1fr]">
                  <dt className="font-heading text-base font-semibold text-ink">{item.title}</dt>
                  <dd className="text-sm leading-6 text-ink-soft">{item.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
          <FramedImage
            section="openings"
            slotId="types-main"
            brief="Aluminum storefront doors and glazed openings on a commercial entry"
            ratio="16 / 10"
            sizes="(min-width: 1024px) 460px, 100vw"
          />
        </div>
      </Section>

      <Section>
        <h2 className={heading}>{openings.processAndDeliverables.processTitle}</h2>
        <ol className="mt-8 grid gap-6 md:grid-cols-3">
          {openings.processAndDeliverables.steps.map((s) => (
            <li key={s.title} className="rounded-xl border border-line bg-surface p-6 shadow-[var(--shadow)]">
              <h3 className="font-heading text-lg font-semibold text-ink">{s.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink-soft">{s.body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-14 grid items-start gap-10 lg:grid-cols-2">
          <div>
            <h2 className={heading}>{openings.processAndDeliverables.uploadTitle}</h2>
            <ul className="mt-6 list-disc space-y-3 pl-5 text-sm leading-6 text-ink-soft">
              {openings.processAndDeliverables.uploadItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={heading}>{openings.processAndDeliverables.receiveTitle}</h2>
            <dl className="mt-6 border-t border-line">
              {openings.processAndDeliverables.receiveItems.map((item) => (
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
            <h2 className={heading}>{openings.pricingAndCoverage.pricingTitle}</h2>
            <p className={body}>
              Every submission starts with a free quote before work begins. Review our{" "}
              <Link href="/pricing/" className="font-medium text-brand-strong underline-offset-2 hover:underline">
                project and monthly estimating pricing
              </Link>{" "}
              to choose single-bid or ongoing support.
            </p>
            <DataTable
              caption={openings.pricingAndCoverage.pricingTitle}
              columns={openings.pricingAndCoverage.columns}
              rows={openings.pricingAndCoverage.rows}
            />
            <p className="mt-5 text-sm leading-6 text-ink-soft">{openings.pricingAndCoverage.coverageNote}</p>
          </div>
          <UsMap />
        </div>
      </Section>

      <Section>
        <h2 className={heading}>{openings.faq.title}</h2>
        <div className="mt-8">
          <OpeningsFaq />
        </div>
      </Section>

      <Section tint id="upload">
        <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className={heading}>{openings.finalCta.title}</h2>
            <p className={body}>{openings.finalCta.body}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="#upload">{openings.finalCta.primaryCta}</Button>
              <Button href="#upload" variant="secondary">
                {openings.finalCta.secondaryCta}
              </Button>
            </div>
            <p className="mt-3 text-sm text-ink-soft">{openings.finalCta.note}</p>
          </div>
          <UploadForm />
        </div>
      </Section>
    </>
  );
}
