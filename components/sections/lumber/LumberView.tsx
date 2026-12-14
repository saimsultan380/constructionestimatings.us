import Link from "next/link";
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
            <p className="mt-3 max-w-[54ch] text-sm text-ink-soft">{lumber.hero.note}</p>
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

      <Section tint>
        <div className="grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className={heading}>{lumber.overview.title}</h2>
            <p className={body}>{lumber.overview.paragraphs[0]}</p>
            <p className={body}>{lumber.overview.paragraphs[1]}</p>
            <p className="mt-5 text-sm">
              <Link href={lumber.overview.framingHref} className="font-semibold text-brand-strong hover:underline">
                {lumber.overview.framingLinkLabel} →
              </Link>
            </p>
          </div>
          <FramedImage
            section="lumber"
            slotId="cover-plans"
            brief="Architectural and structural wood framing plan sheets calibrated for lumber takeoff"
            ratio="4 / 3"
            sizes="(min-width: 1024px) 520px, 100vw"
          />
        </div>
      </Section>

      <Section>
        <h2 className={heading}>{lumber.assemblies.title}</h2>
        <p className={body}>{lumber.assemblies.intro}</p>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {lumber.assemblies.groups.map((g) => (
            <article key={g.heading} className="rounded-xl border border-line bg-surface p-6 shadow-[var(--shadow)]">
              <h3 className="font-heading text-lg font-semibold text-ink">{g.heading}</h3>
              <p className="mt-3 text-sm leading-6 text-ink-soft">{g.body}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section tint>
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
          <div>
            <h2 className={heading}>{lumber.measurement.title}</h2>
            <p className={body}>{lumber.measurement.intro}</p>
            <DataTable
              caption={lumber.measurement.title}
              columns={lumber.measurement.columns}
              rows={lumber.measurement.rows}
            />
          </div>
          <aside className="rounded-xl border border-line bg-surface p-6 shadow-[var(--shadow)] lg:sticky lg:top-32">
            <h3 className="font-heading text-lg font-semibold text-brand-strong">{lumber.measurement.exampleTitle}</h3>
            <p className="mt-3 text-sm leading-6 text-ink-soft">{lumber.measurement.exampleBody}</p>
          </aside>
        </div>
      </Section>

      <section className="bg-surface px-4 py-2 min-[480px]:px-6">
        <div className="mx-auto flex w-full max-w-[1240px] flex-col items-start gap-4 rounded-xl bg-accent px-6 py-8 md:flex-row md:items-center md:justify-between md:px-8">
          <p className="max-w-[38ch] font-heading text-xl font-semibold leading-snug text-ink lg:text-2xl">
            {lumber.measurement.prompt}
          </p>
          <Button href="#upload" variant="onYellow">
            {lumber.measurement.cta}
          </Button>
        </div>
      </section>

      <Section>
        <h2 className={heading}>{lumber.vsFraming.title}</h2>
        <p className={body}>{lumber.vsFraming.intro}</p>
        <DataTable
          caption={lumber.vsFraming.title}
          columns={lumber.vsFraming.columns}
          rows={lumber.vsFraming.rows}
        />
        <div className="mt-6 flex flex-wrap gap-6 text-sm">
          {lumber.vsFraming.links.map((l) => (
            <Link key={l.href} href={l.href} className="font-semibold text-brand-strong hover:underline">
              {l.label} →
            </Link>
          ))}
        </div>
      </Section>

      <Section tint>
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <div>
            <h2 className={heading}>{lumber.deliverablesAndProcess.deliverablesTitle}</h2>
            <dl className="mt-6 border-t border-line">
              {lumber.deliverablesAndProcess.deliverables.map((item) => (
                <div key={item.title} className="border-b border-line py-3">
                  <dt className="font-semibold text-ink">{item.title}</dt>
                  <dd className="text-sm text-ink-soft">{item.body}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className={heading}>{lumber.deliverablesAndProcess.processTitle}</h2>
            <ul className="mt-6 space-y-4">
              {lumber.deliverablesAndProcess.steps.map((s) => (
                <li key={s} className="rounded-xl border border-line bg-surface p-5 text-sm leading-6 text-ink shadow-[var(--shadow)]">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <h2 className={heading}>{lumber.projectTypesAndCsi.projectsTitle}</h2>
            <div className="mt-6 border-t border-line">
              {lumber.projectTypesAndCsi.projectGroups.map((g) => (
                <div key={g.title} className="border-b border-line py-4">
                  <h3 className="font-heading text-lg font-semibold text-ink">{g.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-ink-soft">{g.body}</p>
                  <Link href={g.href} className="mt-2 inline-block text-sm font-semibold text-brand-strong hover:underline">
                    {g.linkLabel} →
                  </Link>
                </div>
              ))}
            </div>
          </div>
          <FramedImage
            section="lumber"
            slotId="types-main"
            brief="Multi-story residential wood stud, joist, and sheathing framing under construction"
            ratio="16 / 10"
            sizes="(min-width: 1024px) 460px, 100vw"
          />
        </div>

        <div className="mt-12">
          <h2 className={heading}>{lumber.projectTypesAndCsi.csiTitle}</h2>
          <p className={body}>{lumber.projectTypesAndCsi.csiIntro}</p>
          <DataTable
            caption={lumber.projectTypesAndCsi.csiTitle}
            columns={["CSI MasterFormat Division 06 section", "Wood framing & panel scope organized"]}
            rows={lumber.projectTypesAndCsi.csiRows}
          />
        </div>
      </Section>

      <Section tint>
        <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <h2 className={heading}>{lumber.pricingAndCoverage.pricingTitle}</h2>
            <p className={body}>{lumber.pricingAndCoverage.pricingIntro}</p>
            <DataTable
              caption={lumber.pricingAndCoverage.pricingTitle}
              columns={["Quote factor", "How it affects turnaround & fee"]}
              rows={lumber.pricingAndCoverage.factors}
            />
            <p className="mt-5 text-sm">
              <Link href={lumber.pricingAndCoverage.pricingHref} className="font-semibold text-brand-strong hover:underline">
                {lumber.pricingAndCoverage.pricingLinkLabel} →
              </Link>
            </p>
          </div>
          <div className="rounded-xl border border-line bg-surface p-6 shadow-[var(--shadow)]">
            <h2 className="font-heading text-2xl font-semibold text-ink">{lumber.pricingAndCoverage.coverageTitle}</h2>
            <p className="mt-4 text-sm leading-6 text-ink-soft">{lumber.pricingAndCoverage.coverageBody}</p>
            <div className="mt-6">
              <UsMap />
            </div>
          </div>
        </div>
      </Section>

      <Section>
        <h2 className={heading}>{lumber.faq.title}</h2>
        <div className="mt-8">
          <LumberFaq />
        </div>
      </Section>

      <RelatedLinks cluster="framing" excludePath="/lumber-takeoff-services/" tint />

      <Section id="upload">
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
