import Link from "next/link";
import { electrical } from "@/content/electrical";
import { Button } from "@/components/ui/Button";
import { FramedImage } from "@/components/ui/FramedImage";
import { Section } from "@/components/ui/Section";
import { UsMap } from "@/components/graphics/UsMap";
import { UploadForm } from "@/components/sections/UploadForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { ElectricalFaq } from "@/components/sections/electrical/ElectricalFaq";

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
        <table className="w-full min-w-[720px] border-collapse text-left text-sm">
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

export function ElectricalView() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: electrical.faq.items.map((item) => ({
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
              {electrical.hero.title}
            </h1>
            <p className={body}>{electrical.hero.body}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="#upload">{electrical.hero.primaryCta}</Button>
              <Button href="#upload" variant="secondary">
                {electrical.hero.secondaryCta}
              </Button>
            </div>
            <p className="mt-3 max-w-[54ch] text-sm text-ink-soft">{electrical.hero.note}</p>
            <dl className="mt-8 grid overflow-hidden rounded-xl border border-line bg-surface sm:grid-cols-2">
              {electrical.hero.stats.map((stat) => (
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
              section="electrical"
              slotId="hero-main"
              alt="Electrical estimating takeoff of power distribution, lighting fixtures, conduit, and wire runs"
              width={640}
              height={440}
              sizes="(min-width: 1024px) 440px, 100vw"
              priority
              className="w-full"
            />
          </div>
        </div>
      </section>

      <Section tone="surface">
        <div className="grid items-start gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <FramedImage
            section="electrical"
            slotId="cover-plans"
            alt="Marked-up commercial electrical floor plan showing panel feeders and lighting circuits"
            width={560}
            height={420}
            sizes="(min-width: 1024px) 460px, 100vw"
            className="w-full"
          />
          <div>
            <h2 className={heading}>{electrical.summary.title}</h2>
            <p className="mt-4 rounded-xl border border-line bg-brand-tint p-5 text-base leading-[1.6] text-ink">
              {electrical.summary.directAnswer}
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {electrical.summary.distinctions.map((item) => (
                <div key={item.title} className="rounded-xl border border-line bg-surface-tint p-5">
                  <h3 className="font-heading text-lg font-semibold text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-[1.6] text-ink-soft">{item.body}</p>
                  {"linkHref" in item && item.linkHref && (
                    <Link
                      href={item.linkHref}
                      className="mt-3 inline-block text-sm font-semibold text-brand underline underline-offset-4 hover:text-ink"
                    >
                      {item.linkText}
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section tone="tint">
        <h2 className={heading}>{electrical.systemsTable.title}</h2>
        <p className={body}>{electrical.systemsTable.intro}</p>
        <DataTable
          caption="Electrical systems and components quantified"
          columns={electrical.systemsTable.columns}
          rows={electrical.systemsTable.rows}
        />
      </Section>

      <Section tone="surface">
        <h2 className={heading}>{electrical.technicalDepth.title}</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {electrical.technicalDepth.cards.map((card) => (
            <div key={card.title} className="rounded-xl border border-line bg-surface-tint p-6">
              <h3 className="font-heading text-lg font-semibold text-ink">{card.title}</h3>
              <p className="mt-2 text-sm leading-[1.6] text-ink-soft">{card.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="tint">
        <h2 className={heading}>{electrical.projectTypes.title}</h2>
        <p className={body}>{electrical.projectTypes.intro}</p>
        <DataTable
          caption="Residential, commercial, and industrial electrical estimating scopes"
          columns={electrical.projectTypes.columns}
          rows={electrical.projectTypes.rows}
        />
        <p className="mt-5 max-w-[70ch] text-sm leading-[1.65] text-ink-soft">
          Explore dedicated workflows for{" "}
          <Link href="/residential-estimating-services/" className="font-semibold text-brand underline underline-offset-4 hover:text-ink">
            residential estimating services
          </Link>
          ,{" "}
          <Link href="/commercial-estimating-service/" className="font-semibold text-brand underline underline-offset-4 hover:text-ink">
            commercial estimating services
          </Link>
          ,{" "}
          <Link href="/industrial-estimating-services/" className="font-semibold text-brand underline underline-offset-4 hover:text-ink">
            industrial estimating services
          </Link>
          , and{" "}
          <Link href="/renovation-estimating-services/" className="font-semibold text-brand underline underline-offset-4 hover:text-ink">
            renovation estimating services
          </Link>{" "}
          when your bid spans multiple divisions.
        </p>
      </Section>

      <Section tone="surface">
        <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <h2 className={heading}>{electrical.comparison.title}</h2>
            <p className={body}>{electrical.comparison.intro}</p>
            <DataTable
              caption="Electrical material takeoff vs complete electrical cost estimate"
              columns={electrical.comparison.columns}
              rows={electrical.comparison.rows}
            />
          </div>
          <FramedImage
            section="electrical"
            slotId="types-main"
            alt="Electrical estimate Excel workbook showing conduit, wire, and device pricing"
            width={520}
            height={420}
            sizes="(min-width: 1024px) 420px, 100vw"
            className="w-full"
          />
        </div>
      </Section>

      <Section tone="tint">
        <h2 className={heading}>{electrical.deliverablesAndChecklist.title}</h2>
        <p className={body}>{electrical.deliverablesAndChecklist.intro}</p>
        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          <div className="rounded-xl border border-line bg-surface p-6">
            <h3 className="font-heading text-xl font-semibold text-ink">
              {electrical.deliverablesAndChecklist.checklistTitle}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {electrical.deliverablesAndChecklist.checklist.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm leading-[1.6] text-ink-soft">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-line bg-surface p-6">
            <h3 className="font-heading text-xl font-semibold text-ink">
              {electrical.deliverablesAndChecklist.deliverablesTitle}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {electrical.deliverablesAndChecklist.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm leading-[1.6] text-ink-soft">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-line bg-surface p-6">
            <h3 className="font-heading text-xl font-semibold text-ink">All 50 US States Covered</h3>
            <p className="mt-2 text-sm leading-[1.6] text-ink-soft">
              Remote electrical estimating tailored to your project ZIP code, union/non-union labor rates, and bid schedule.
            </p>
            <div className="mt-4">
              <UsMap />
            </div>
          </div>
        </div>
      </Section>

      <ElectricalFaq />

      <Section tone="tint">
        <div className="rounded-2xl border border-line bg-surface p-8 text-center lg:p-12">
          <h2 className="font-heading text-[28px] font-semibold leading-[1.15] text-ink lg:text-[36px]">
            {electrical.finalCta.title}
          </h2>
          <p className="mx-auto mt-4 max-w-[60ch] text-base leading-[1.6] text-ink-soft">{electrical.finalCta.body}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button href="#upload">{electrical.finalCta.primaryCta}</Button>
            <Button href="#upload" variant="secondary">
              {electrical.finalCta.secondaryCta}
            </Button>
          </div>
        </div>
      </Section>

      <UploadForm id="upload" />
    </>
  );
}
