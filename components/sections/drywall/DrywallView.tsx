import Link from "next/link";
import { drywall } from "@/content/drywall";
import { Button } from "@/components/ui/Button";
import { FramedImage } from "@/components/ui/FramedImage";
import { Section } from "@/components/ui/Section";
import { UsMap } from "@/components/graphics/UsMap";
import { UploadForm } from "@/components/sections/UploadForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { DrywallFaq } from "@/components/sections/drywall/DrywallFaq";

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

export function DrywallView() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: drywall.faq.items.map((item) => ({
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
              {drywall.hero.title}
            </h1>
            <p className={body}>{drywall.hero.body}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="#upload">{drywall.hero.primaryCta}</Button>
              <Button href="#upload" variant="secondary">
                {drywall.hero.secondaryCta}
              </Button>
            </div>
            <p className="mt-3 max-w-[56ch] text-sm text-ink-soft">{drywall.hero.note}</p>
            <dl className="mt-8 grid overflow-hidden rounded-xl border border-line bg-surface sm:grid-cols-2">
              {drywall.hero.stats.map((stat) => (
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
              section="drywall"
              slotId="hero-main"
              brief="Interior metal stud partitions and gypsum board during drywall installation"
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
            <h2 className={heading}>{drywall.overview.title}</h2>
            <p className={body}>{drywall.overview.lead}</p>
            <p className={body}>
              Order quantity-only{" "}
              <Link href="/construction-takeoff-services/" className="font-medium text-brand-strong underline-offset-2 hover:underline">
                construction takeoff services
              </Link>{" "}
              when you apply your own supplier pricing, or request complete{" "}
              <Link href="/commercial-estimating-service/" className="font-medium text-brand-strong underline-offset-2 hover:underline">
                commercial construction estimating
              </Link>{" "}
              or{" "}
              <Link href="/residential-estimating-services/" className="font-medium text-brand-strong underline-offset-2 hover:underline">
                residential cost estimating
              </Link>{" "}
              packages with hang and finish labor hours included.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {drywall.overview.assemblies.map((item) => (
                <li key={item} className="rounded-lg border border-line bg-surface px-3 py-2 text-sm font-medium text-ink">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <FramedImage
            section="drywall"
            slotId="cover-plans"
            brief="Floor plans with partition types marked for a drywall area takeoff"
            ratio="4 / 3"
            sizes="(min-width: 1024px) 520px, 100vw"
          />
        </div>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.18fr_0.82fr] lg:items-start">
          <div>
            <h2 className={heading}>{drywall.assemblyTakeoff.title}</h2>
            <p className={body}>{drywall.assemblyTakeoff.intro}</p>
            <DataTable
              caption={drywall.assemblyTakeoff.title}
              columns={drywall.assemblyTakeoff.columns}
              rows={drywall.assemblyTakeoff.rows}
            />
            <p className={body}>
              Door and window counts from{" "}
              <Link href="/openings-estimating-services/" className="font-medium text-brand-strong underline-offset-2 hover:underline">
                openings estimating
              </Link>{" "}
              help verify wall deductions cleanly, while wet-area waterproofing membranes stay isolated in{" "}
              <Link href="/waterproofing-estimating-services/" className="font-medium text-brand-strong underline-offset-2 hover:underline">
                waterproofing estimating
              </Link>
              .
            </p>
          </div>
          <aside className="rounded-xl border border-line bg-brand-tint p-6 shadow-[var(--shadow)] lg:sticky lg:top-32">
            <h3 className="font-heading text-lg font-semibold text-brand-strong">{drywall.assemblyTakeoff.exampleTitle}</h3>
            <p className="mt-3 text-sm leading-6 text-ink">{drywall.assemblyTakeoff.exampleBody}</p>
          </aside>
        </div>
      </Section>

      <section className="bg-surface px-4 py-2 min-[480px]:px-6">
        <div className="mx-auto flex w-full max-w-[1240px] flex-col items-start gap-4 rounded-xl bg-accent px-6 py-8 md:flex-row md:items-center md:justify-between md:px-8">
          <p className="max-w-[38ch] font-heading text-xl font-semibold leading-snug text-ink lg:text-2xl">
            {drywall.assemblyTakeoff.prompt}
          </p>
          <Button href="#upload" variant="onYellow">
            {drywall.assemblyTakeoff.cta}
          </Button>
        </div>
      </section>

      <Section tint>
        <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <h2 className={heading}>{drywall.metalStudAndFinish.title}</h2>
            <p className={body}>
              We keep interior partition framing clearly distinct from primary{" "}
              <Link href="/framing-estimating-services/" className="font-medium text-brand-strong underline-offset-2 hover:underline">
                structural framing estimating
              </Link>
              , acoustic batt{" "}
              <Link href="/insulation-estimating-services/" className="font-medium text-brand-strong underline-offset-2 hover:underline">
                insulation estimating
              </Link>
              , and downstream{" "}
              <Link href="/painting-estimating-services/" className="font-medium text-brand-strong underline-offset-2 hover:underline">
                painting estimating services
              </Link>
              .
            </p>
            <div className="mt-8 space-y-5">
              {drywall.metalStudAndFinish.groups.map((g) => (
                <article key={g.heading} className="rounded-xl border border-line bg-surface p-6 shadow-[var(--shadow)]">
                  <h3 className="font-heading text-lg font-semibold text-ink">{g.heading}</h3>
                  <p className="mt-2 text-sm leading-6 text-ink-soft">{g.body}</p>
                </article>
              ))}
            </div>
          </div>
          <FramedImage
            section="drywall"
            slotId="types-main"
            brief="Gypsum board on metal studs in a commercial office interior"
            ratio="16 / 10"
            sizes="(min-width: 1024px) 460px, 100vw"
          />
        </div>
      </Section>

      <Section>
        <h2 className={heading}>{drywall.takeoffVsEstimateAndChallenges.title}</h2>
        <DataTable
          caption={drywall.takeoffVsEstimateAndChallenges.title}
          columns={drywall.takeoffVsEstimateAndChallenges.columns}
          rows={drywall.takeoffVsEstimateAndChallenges.rows}
        />
        <DataTable
          caption="CSI Division 09 Drywall and Metal Stud Sections"
          columns={drywall.takeoffVsEstimateAndChallenges.csiColumns}
          rows={drywall.takeoffVsEstimateAndChallenges.csiRows}
        />
      </Section>

      <Section tint>
        <h2 className={heading}>{drywall.processAndDeliverables.processTitle}</h2>
        <ol className="mt-8 grid gap-6 md:grid-cols-3">
          {drywall.processAndDeliverables.steps.map((s) => (
            <li key={s.title} className="rounded-xl border border-line bg-surface p-6 shadow-[var(--shadow)]">
              <h3 className="font-heading text-lg font-semibold text-ink">{s.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink-soft">{s.body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-14 grid items-start gap-10 lg:grid-cols-2">
          <div>
            <h2 className={heading}>{drywall.processAndDeliverables.sendTitle}</h2>
            <ul className="mt-6 list-disc space-y-3 pl-5 text-sm leading-6 text-ink-soft">
              {drywall.processAndDeliverables.sendItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={heading}>{drywall.processAndDeliverables.receiveTitle}</h2>
            <dl className="mt-6 border-t border-line">
              {drywall.processAndDeliverables.receiveItems.map((item) => (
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
            <h2 className={heading}>{drywall.pricingAndCoverage.pricingTitle}</h2>
            <p className={body}>
              Every bid starts with a free upfront quote. Compare single-project and monthly options on our{" "}
              <Link href="/pricing/" className="font-medium text-brand-strong underline-offset-2 hover:underline">
                estimating pricing page
              </Link>
              .
            </p>
            <DataTable
              caption={drywall.pricingAndCoverage.pricingTitle}
              columns={drywall.pricingAndCoverage.columns}
              rows={drywall.pricingAndCoverage.rows}
            />
            <p className="mt-5 text-sm leading-6 text-ink-soft">{drywall.pricingAndCoverage.coverageNote}</p>
          </div>
          <UsMap />
        </div>
      </Section>

      <Section tint>
        <h2 className={heading}>{drywall.faq.title}</h2>
        <div className="mt-8">
          <DrywallFaq />
        </div>
      </Section>

      <Section id="upload">
        <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className={heading}>{drywall.finalCta.title}</h2>
            <p className={body}>{drywall.finalCta.body}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="#upload">{drywall.finalCta.primaryCta}</Button>
              <Button href="#upload" variant="secondary">
                {drywall.finalCta.secondaryCta}
              </Button>
            </div>
            <p className="mt-3 text-sm text-ink-soft">{drywall.finalCta.note}</p>
          </div>
          <UploadForm />
        </div>
      </Section>
    </>
  );
}
