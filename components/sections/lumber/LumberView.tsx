import Link from "next/link";
import { statePageHref } from "@/lib/internal-links";
import { lumber } from "@/content/lumber";
import { Button } from "@/components/ui/Button";
import { FramedImage } from "@/components/ui/FramedImage";
import { Section } from "@/components/ui/Section";
import { UsMap } from "@/components/graphics/UsMap";
import { UploadForm } from "@/components/sections/UploadForm";
import { RelatedLinks } from "@/components/sections/RelatedLinks";
import { JsonLd } from "@/components/seo/JsonLd";
import { LumberFaq } from "@/components/sections/lumber/LumberFaq";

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

export function LumberView() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: lumber.faq.items.map((item) => ({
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
              {lumber.hero.title}
            </h1>
            <p className={body}>{lumber.hero.body}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="#upload">{lumber.hero.primaryCta}</Button>
              <Button href="#upload" variant="secondary">
                {lumber.hero.secondaryCta}
              </Button>
            </div>
            <p className="mt-3 max-w-[48ch] text-sm text-ink-soft">{lumber.hero.note}</p>
            <dl className="mt-8 grid overflow-hidden rounded-xl border border-line bg-surface sm:grid-cols-2">
              {lumber.hero.stats.map((stat) => (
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
              section="lumber"
              slotId="hero-main"
              brief="Framing dimensional lumber and wood studs prepared for material takeoff"
              ratio="4 / 3"
              priority
              sizes="(min-width: 1024px) 480px, 100vw"
            />
          </div>
        </div>
      </section>

      <RelatedLinks cluster="framing" excludePath="/lumber-takeoff-services/" tint />

      <Section>
        <div className="grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className={heading}>{lumber.cover.title}</h2>
            <p className={body}>{lumber.cover.paragraphs[0]}</p>
            <h3 className="mt-8 font-heading text-lg font-semibold">{lumber.cover.systemsLabel}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {lumber.cover.systems.map((system) => (
                <li
                  key={system}
                  className="rounded-lg border border-line bg-surface px-3 py-2 text-sm font-medium text-ink"
                >
                  {system}
                </li>
              ))}
            </ul>
            <p className={body}>{lumber.cover.paragraphs[1]}</p>
          </div>
          <FramedImage
            section="lumber"
            slotId="cover-plans"
            brief="Framing plans and lumber cut list sheets ready for takeoff"
            ratio="4 / 3"
            sizes="(min-width: 1024px) 520px, 100vw"
          />
        </div>
      </Section>

      <Section>
        <h2 className={heading}>{lumber.lumber.title}</h2>
        <p className={body}>{lumber.lumber.intro}</p>
        <p className="mt-4 max-w-[68ch] text-ink">{lumber.lumber.note}</p>
        <DataTable caption={lumber.lumber.title} columns={lumber.lumber.columns} rows={lumber.lumber.rows} />
      </Section>

      <section className="bg-surface px-4 py-2 min-[480px]:px-6">
        <div className="mx-auto flex w-full max-w-[1240px] flex-col items-start gap-4 rounded-xl bg-accent px-6 py-8 md:flex-row md:items-center md:justify-between md:px-8">
          <p className="max-w-[36ch] font-heading text-xl font-semibold leading-snug text-ink lg:text-2xl">
            {lumber.lumber.prompt}
          </p>
          <Button href="#upload" variant="onYellow">
            {lumber.lumber.cta}
          </Button>
        </div>
      </section>

      <RelatedLinks cluster="framing" excludePath="/lumber-takeoff-services/" tint />

      <Section>
        <h2 className={heading}>{lumber.services.title}</h2>
        <p className={body}>{lumber.services.intro}</p>
        <h3 className="mt-10 font-heading text-xl font-semibold">{lumber.services.takeoffLabel}</h3>
        <div className="mt-4 border-t border-line">
          {lumber.services.takeoff.map((item, index) => (
            <article key={item.title} className="grid gap-3 border-b border-line py-6 lg:grid-cols-[16rem_1fr] lg:gap-10">
              <h4 className="font-heading text-xl font-semibold">
                <span className="mr-3 tabular text-brand-strong">{String(index + 1).padStart(2, "0")}</span>
                {item.title}
              </h4>
              <p className="max-w-[68ch] text-ink-soft">{item.body}</p>
            </article>
          ))}
        </div>
        <h3 className="mt-12 font-heading text-xl font-semibold">{lumber.services.estimatingLabel}</h3>
        <div className="mt-4 border-t border-line">
          {lumber.services.estimating.map((item, index) => (
            <article key={item.title} className="grid gap-3 border-b border-line py-6 lg:grid-cols-[16rem_1fr] lg:gap-10">
              <h4 className="font-heading text-xl font-semibold">
                <span className="mr-3 tabular text-brand-strong">{String(index + 1).padStart(2, "0")}</span>
                {item.title}
              </h4>
              <p className="max-w-[68ch] text-ink-soft">{item.body}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <h2 className={heading}>{lumber.steps.title}</h2>
        <p className={body}>{lumber.steps.intro}</p>
        <ol className="mt-10 grid gap-8 lg:grid-cols-3 lg:gap-0">
          {lumber.steps.items.map((item, index) => (
            <li
              key={item.title}
              className="lg:border-l lg:border-line lg:pl-6 lg:pr-6 lg:first:border-l-0 lg:first:pl-0"
            >
              <p className="font-heading text-sm font-semibold tabular text-brand-strong">Step {index + 1}</p>
              <h3 className="mt-2 font-heading text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 text-ink-soft">{item.body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 flex flex-col items-start gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-heading text-lg font-semibold">{lumber.steps.prompt}</p>
          <Button href="#upload">{lumber.steps.cta}</Button>
        </div>
      </Section>

      <RelatedLinks cluster="framing" excludePath="/lumber-takeoff-services/" tint />

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
          <div>
            <h2 className={heading}>{lumber.formulas.title}</h2>
            <p className={body}>{lumber.formulas.intro}</p>
            <DataTable
              caption={lumber.formulas.title}
              columns={lumber.formulas.columns}
              rows={lumber.formulas.rows}
            />
          </div>
          <aside className="rounded-xl border border-line bg-brand-tint p-6 shadow-[var(--shadow)] lg:sticky lg:top-32">
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-strong">Board feet calculation</p>
            <p className="mt-4 text-base leading-[1.6] text-ink">{lumber.formulas.example}</p>
          </aside>
        </div>
      </Section>

      <Section>
        <h2 className={heading}>{lumber.comparison.title}</h2>
        <p className={body}>{lumber.comparison.intro}</p>
        <DataTable
          caption={lumber.comparison.title}
          columns={lumber.comparison.columns}
          rows={lumber.comparison.rows}
        />
      </Section>

      <RelatedLinks cluster="framing" excludePath="/lumber-takeoff-services/" tint />

      <Section>
        <h2 className={heading}>{lumber.scope.title}</h2>
        <p className={body}>{lumber.scope.intro}</p>
        <DataTable caption={lumber.scope.title} columns={lumber.scope.columns} rows={lumber.scope.rows} />
        <p className="mt-4 text-sm text-ink-soft">{lumber.scope.key}</p>
      </Section>

      <Section>
        <h2 className={heading}>{lumber.pricingMethod.title}</h2>
        <p className={body}>{lumber.pricingMethod.intro}</p>
        <DataTable
          caption={lumber.pricingMethod.title}
          columns={lumber.pricingMethod.columns}
          rows={lumber.pricingMethod.items.map((item) => [item.title, item.body])}
        />
      </Section>

      <RelatedLinks cluster="framing" excludePath="/lumber-takeoff-services/" tint />

      <Section>
        <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <h2 className={heading}>{lumber.types.title}</h2>
            <p className={body}>{lumber.types.intro}</p>
          </div>
          <FramedImage
            section="lumber"
            slotId="types-main"
            brief="Framing dimensional lumber and joist assemblies on residential structure"
            ratio="16 / 10"
            sizes="(min-width: 1024px) 460px, 100vw"
          />
        </div>
        <dl className="mt-10 border-t border-line">
          {lumber.types.groups.map((group) => (
            <div key={group.title} className="grid gap-2 border-b border-line py-4 lg:grid-cols-[16rem_1fr]">
              <dt className="font-heading text-lg font-semibold">{group.title}</dt>
              <dd className="text-ink-soft">{group.body}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section>
        <h2 className={heading}>{lumber.csi.title}</h2>
        <p className={body}>{lumber.csi.intro}</p>
        <DataTable caption={lumber.csi.title} columns={lumber.csi.columns} rows={lumber.csi.rows} />
      </Section>

      <RelatedLinks cluster="framing" excludePath="/lumber-takeoff-services/" tint />

      <Section>
        <h2 className={heading}>{lumber.software.title}</h2>
        <p className={body}>{lumber.software.intro}</p>
        <dl className="mt-8 border-t border-line">
          {lumber.software.rows.map((row) => (
            <div key={row.label} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[16rem_1fr] sm:gap-6">
              <dt className="font-semibold text-ink">{row.label}</dt>
              <dd className="text-ink-soft">{row.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 max-w-[68ch] text-ink">{lumber.software.note}</p>
      </Section>

      <Section>
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <div>
            <h2 className={heading}>{lumber.start.title}</h2>
            <p className={body}>{lumber.start.intro}</p>
            <h3 className="mt-6 font-heading text-lg font-semibold">{lumber.start.drawingsLabel}</h3>
            <ul className="mt-3 border-t border-line">
              {lumber.start.drawings.map((item, index) => (
                <li key={item} className="grid grid-cols-[2.5rem_1fr] gap-3 border-b border-line py-3">
                  <span className="tabular text-sm font-semibold text-brand-strong">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <h3 className="mt-6 font-heading text-lg font-semibold">{lumber.start.detailsLabel}</h3>
            <ul className="mt-3 border-t border-line">
              {lumber.start.details.map((item, index) => (
                <li key={item} className="grid grid-cols-[2.5rem_1fr] gap-3 border-b border-line py-3">
                  <span className="tabular text-sm font-semibold text-brand-strong">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={heading}>{lumber.includes.title}</h2>
            <p className={body}>{lumber.includes.intro}</p>
            <dl className="mt-6 border-t border-line">
              {lumber.includes.items.map((item) => (
                <div key={item.title} className="border-b border-line py-3">
                  <dt className="font-semibold">{item.title}</dt>
                  <dd className="text-ink-soft">{item.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Section>

      <RelatedLinks cluster="framing" excludePath="/lumber-takeoff-services/" tint />

      <Section>
        <h2 className={heading}>{lumber.why.title}</h2>
        <p className={body}>{lumber.why.intro}</p>
        <ul className="mt-8 grid overflow-hidden rounded-xl border border-line sm:grid-cols-2">
          {lumber.why.items.map((item) => (
            <li
              key={item}
              className="border-b border-line px-4 py-4 font-semibold last:border-b-0 sm:[&:nth-child(odd)]:border-r sm:[&:nth-last-child(-n+2)]:border-b-0"
            >
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-[68ch] text-ink-soft">{lumber.why.close}</p>
      </Section>

      <Section>
        <h2 className={heading}>{lumber.pricing.title}</h2>
        <p className={body}>{lumber.pricing.intro}</p>
        <DataTable
          caption={lumber.pricing.title}
          columns={lumber.pricing.columns}
          rows={lumber.pricing.items.map((item) => [item.title, item.body])}
        />
      </Section>

      <RelatedLinks cluster="framing" excludePath="/lumber-takeoff-services/" tint />

      <Section>
        <div className="grid items-center gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <h2 className={heading}>{lumber.coverage.title}</h2>
            <p className={body}>{lumber.coverage.body}</p>
            <p className={body}>{lumber.coverage.note}</p>
          </div>
          <UsMap />
        </div>
        <div className="mt-8 border-t border-line pt-6">
          <h3 className="font-heading text-lg font-semibold">{lumber.coverage.areasLabel}</h3>
          <ul className="mt-4 grid gap-x-8 sm:grid-cols-2">
            {lumber.coverage.areas.map((area) => {
              const href = statePageHref(area);
              return (
                <li key={area} className="border-b border-line py-3 text-sm text-ink">
                  {href ? (
                    <Link href={href} className="font-medium text-brand-strong hover:underline">
                      {area}
                    </Link>
                  ) : (
                    area
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </Section>

      <Section>
        <h2 className={heading}>{lumber.faq.title}</h2>
        <div className="mt-8">
          <LumberFaq />
        </div>
      </Section>

      <RelatedLinks cluster="framing" excludePath="/lumber-takeoff-services/" />

      <RelatedLinks cluster="framing" excludePath="/lumber-takeoff-services/" tint />

      <Section>
        <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className={heading}>{lumber.finalCta.title}</h2>
            <p className={body}>{lumber.finalCta.body}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="#upload">{lumber.finalCta.primaryCta}</Button>
              <Button href="#upload" variant="secondary">
                {lumber.finalCta.secondaryCta}
              </Button>
            </div>
            <p className="mt-3 text-sm text-ink-soft">{lumber.finalCta.note}</p>
          </div>
          <UploadForm />
        </div>
      </Section>
    </>
  );
}
