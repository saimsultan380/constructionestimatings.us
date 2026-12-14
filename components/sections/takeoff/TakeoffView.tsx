import Link from "next/link";
import { takeoff } from "@/content/takeoff";
import { Button } from "@/components/ui/Button";
import { FramedImage } from "@/components/ui/FramedImage";
import { Section } from "@/components/ui/Section";
import { UsMap } from "@/components/graphics/UsMap";
import { UploadForm } from "@/components/sections/UploadForm";
import { RelatedLinks } from "@/components/sections/RelatedLinks";
import { JsonLd } from "@/components/seo/JsonLd";
import { TakeoffFaq } from "@/components/sections/takeoff/TakeoffFaq";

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

export function TakeoffView() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: takeoff.faq.items.map((item) => ({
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
              {takeoff.hero.title}
            </h1>
            <p className={body}>{takeoff.hero.body}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="#upload">{takeoff.hero.primaryCta}</Button>
              <Button href="#upload" variant="secondary">
                {takeoff.hero.secondaryCta}
              </Button>
            </div>
            <p className="mt-3 max-w-[54ch] text-sm text-ink-soft">{takeoff.hero.note}</p>
            <dl className="mt-8 grid overflow-hidden rounded-xl border border-line bg-surface sm:grid-cols-2">
              {takeoff.hero.stats.map((stat) => (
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
              section="takeoff"
              slotId="hero-main"
              brief="Estimator measuring a plan set with counts, lengths, and areas marked"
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
            <h2 className={heading}>{takeoff.overview.title}</h2>
            <p className={body}>{takeoff.overview.paragraphs[0]}</p>
            <p className={body}>{takeoff.overview.paragraphs[1]}</p>
            <h3 className="mt-8 font-heading text-lg font-semibold">{takeoff.overview.scopeOptionsLabel}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {takeoff.overview.scopeOptions.map((option) => (
                <li
                  key={option}
                  className="rounded-lg border border-line bg-surface px-3 py-2 text-sm font-medium text-ink"
                >
                  {option}
                </li>
              ))}
            </ul>
          </div>
          <FramedImage
            section="takeoff"
            slotId="cover-plans"
            brief="Calibrated architectural and structural plan sheets prepared for digital quantity takeoff"
            ratio="4 / 3"
            sizes="(min-width: 1024px) 520px, 100vw"
          />
        </div>
      </Section>

      <Section>
        <h2 className={heading}>{takeoff.distinctions.title}</h2>
        <p className={body}>{takeoff.distinctions.intro}</p>
        <DataTable
          caption={takeoff.distinctions.title}
          columns={takeoff.distinctions.columns}
          rows={takeoff.distinctions.rows}
        />
        <p className="mt-5 text-sm">
          <Link href={takeoff.distinctions.boqHref} className="font-semibold text-brand-strong hover:underline">
            {takeoff.distinctions.boqLinkLabel} →
          </Link>
        </p>
      </Section>

      <Section tint>
        <h2 className={heading}>{takeoff.measurement.title}</h2>
        <p className={body}>{takeoff.measurement.intro}</p>
        <DataTable
          caption={takeoff.measurement.title}
          columns={takeoff.measurement.columns}
          rows={takeoff.measurement.rows}
        />
        <h3 className="mt-10 font-heading text-xl font-semibold text-ink">{takeoff.measurement.examplesTitle}</h3>
        <div className="mt-4 grid gap-6 lg:grid-cols-2">
          {takeoff.measurement.examples.map((ex) => (
            <aside key={ex.heading} className="rounded-xl border border-line bg-surface p-6 shadow-[var(--shadow)]">
              <p className="font-heading text-base font-semibold text-brand-strong">{ex.heading}</p>
              <p className="mt-3 text-sm leading-6 text-ink-soft">{ex.body}</p>
            </aside>
          ))}
        </div>
      </Section>

      <section className="bg-surface px-4 py-2 min-[480px]:px-6">
        <div className="mx-auto flex w-full max-w-[1240px] flex-col items-start gap-4 rounded-xl bg-accent px-6 py-8 md:flex-row md:items-center md:justify-between md:px-8">
          <p className="max-w-[38ch] font-heading text-xl font-semibold leading-snug text-ink lg:text-2xl">
            {takeoff.measurement.prompt}
          </p>
          <Button href="#upload" variant="onYellow">
            {takeoff.measurement.cta}
          </Button>
        </div>
      </section>

      <Section>
        <h2 className={heading}>{takeoff.tradesCsi.title}</h2>
        <p className={body}>{takeoff.tradesCsi.intro}</p>
        <div className="mt-10 space-y-10">
          {takeoff.tradesCsi.groups.map((group) => (
            <div key={group.heading}>
              <h3 className="font-heading text-xl font-semibold text-ink">{group.heading}</h3>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                {group.items.map((item) => (
                  <article key={item.division} className="rounded-xl border border-line bg-surface p-5 shadow-[var(--shadow)]">
                    <p className="font-heading text-base font-semibold text-ink">{item.division}</p>
                    <p className="mt-2 text-sm leading-6 text-ink-soft">{item.scope}</p>
                    <p className="mt-3 text-sm">
                      <Link href={item.href} className="font-semibold text-brand-strong hover:underline">
                        {item.linkLabel} →
                      </Link>
                    </p>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section tint>
        <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <h2 className={heading}>{takeoff.projectTypes.title}</h2>
            <p className={body}>{takeoff.projectTypes.intro}</p>
          </div>
          <FramedImage
            section="takeoff"
            slotId="types-main"
            brief="Commercial and residential blueprint sets organized by project type for takeoff"
            ratio="16 / 10"
            sizes="(min-width: 1024px) 460px, 100vw"
          />
        </div>
        <div className="mt-10 border-t border-line">
          {takeoff.projectTypes.groups.map((group) => (
            <div key={group.title} className="grid gap-3 border-b border-line py-5 lg:grid-cols-[18rem_1fr_auto] lg:items-baseline lg:gap-8">
              <h3 className="font-heading text-lg font-semibold text-ink">{group.title}</h3>
              <p className="text-sm leading-6 text-ink-soft">{group.body}</p>
              <Link href={group.href} className="text-sm font-semibold text-brand-strong hover:underline">
                {group.linkLabel} →
              </Link>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <h2 className={heading}>{takeoff.workflow.title}</h2>
        <p className={body}>{takeoff.workflow.intro}</p>
        <ol className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-5">
          {takeoff.workflow.steps.map((s) => (
            <li key={s.step} className="rounded-xl border border-line bg-surface p-5 shadow-[var(--shadow)]">
              <p className="font-heading text-sm font-semibold tabular text-brand-strong">Step {s.step}</p>
              <h3 className="mt-2 font-heading text-lg font-semibold text-ink">{s.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink-soft">{s.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tint>
        <h2 className={heading}>{takeoff.software.title}</h2>
        <p className={body}>{takeoff.software.intro}</p>
        <dl className="mt-8 border-t border-line">
          {takeoff.software.rows.map((row) => (
            <div key={row.label} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[16rem_1fr] sm:gap-6">
              <dt className="font-semibold text-ink">{row.label}</dt>
              <dd className="text-ink-soft">{row.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 max-w-[68ch] text-ink">{takeoff.software.note}</p>
      </Section>

      <Section>
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <div>
            <h2 className={heading}>{takeoff.deliverablesAndInputs.deliverablesTitle}</h2>
            <p className={body}>{takeoff.deliverablesAndInputs.deliverablesIntro}</p>
            <dl className="mt-6 border-t border-line">
              {takeoff.deliverablesAndInputs.deliverables.map((item) => (
                <div key={item.title} className="border-b border-line py-3">
                  <dt className="font-semibold text-ink">{item.title}</dt>
                  <dd className="text-sm text-ink-soft">{item.body}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className={heading}>{takeoff.deliverablesAndInputs.inputsTitle}</h2>
            <p className={body}>{takeoff.deliverablesAndInputs.inputsIntro}</p>
            <ul className="mt-6 border-t border-line">
              {takeoff.deliverablesAndInputs.inputs.map((item, index) => (
                <li key={item} className="grid grid-cols-[2.5rem_1fr] gap-3 border-b border-line py-3.5 text-sm text-ink">
                  <span className="tabular font-semibold text-brand-strong">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tint>
        <h2 className={heading}>{takeoff.bidPrep.title}</h2>
        <p className={body}>{takeoff.bidPrep.intro}</p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {takeoff.bidPrep.cards.map((card) => (
            <article key={card.title} className="rounded-xl border border-line bg-surface p-6 shadow-[var(--shadow)]">
              <h3 className="font-heading text-lg font-semibold text-ink">{card.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink-soft">{card.body}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <h2 className={heading}>{takeoff.pricing.title}</h2>
        <p className={body}>{takeoff.pricing.intro}</p>
        <DataTable caption={takeoff.pricing.title} columns={takeoff.pricing.columns} rows={takeoff.pricing.rows} />
        <p className="mt-5 text-sm">
          <Link href={takeoff.pricing.pricingHref} className="font-semibold text-brand-strong hover:underline">
            {takeoff.pricing.pricingLinkLabel} →
          </Link>
        </p>
      </Section>

      <Section tint>
        <div className="grid items-center gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <h2 className={heading}>{takeoff.coverage.title}</h2>
            <p className={body}>{takeoff.coverage.body}</p>
            <p className={body}>{takeoff.coverage.note}</p>
          </div>
          <UsMap />
        </div>
      </Section>

      <Section>
        <h2 className={heading}>{takeoff.faq.title}</h2>
        <div className="mt-8">
          <TakeoffFaq />
        </div>
      </Section>

      <RelatedLinks cluster="commercial" excludePath="/construction-takeoff-services/" tint />

      <Section id="upload">
        <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className={heading}>{takeoff.finalCta.title}</h2>
            <p className={body}>{takeoff.finalCta.body}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="#upload">{takeoff.finalCta.primaryCta}</Button>
              <Button href="#upload" variant="secondary">
                {takeoff.finalCta.secondaryCta}
              </Button>
            </div>
            <p className="mt-3 text-sm text-ink-soft">{takeoff.finalCta.note}</p>
          </div>
          <UploadForm />
        </div>
      </Section>
    </>
  );
}
