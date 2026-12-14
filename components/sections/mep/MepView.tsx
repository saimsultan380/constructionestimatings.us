import Link from "next/link";
import { mep } from "@/content/mep";
import { Button } from "@/components/ui/Button";
import { FramedImage } from "@/components/ui/FramedImage";
import { Section } from "@/components/ui/Section";
import { UsMap } from "@/components/graphics/UsMap";
import { UploadForm } from "@/components/sections/UploadForm";
import { RelatedLinks } from "@/components/sections/RelatedLinks";
import { JsonLd } from "@/components/seo/JsonLd";
import { MepFaq } from "@/components/sections/mep/MepFaq";

const heading = "font-heading text-[28px] font-semibold leading-[1.15] text-ink lg:text-[40px]";
const body = "mt-4 max-w-[68ch] text-base leading-[1.6] text-ink-soft lg:text-[17px]";

type Cell = string | { readonly label: string; readonly href: string };

function DataTable({
  caption,
  columns,
  rows,
}: {
  caption: string;
  columns: readonly string[];
  rows: readonly (readonly Cell[])[];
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
            {rows.map((row, rIdx) => (
              <tr key={rIdx} className="border-b border-line last:border-b-0">
                <th scope="row" className="px-4 py-3 align-top font-semibold text-ink">
                  {typeof row[0] === "string" ? (
                    row[0]
                  ) : (
                    <Link href={row[0].href} className="text-brand-strong hover:underline">
                      {row[0].label}
                    </Link>
                  )}
                </th>
                {row.slice(1).map((cell, index) => (
                  <td key={index} className="px-4 py-3 align-top text-ink-soft">
                    {typeof cell === "string" ? (
                      cell
                    ) : (
                      <Link href={cell.href} className="font-semibold text-brand-strong hover:underline">
                        {cell.label}
                      </Link>
                    )}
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

export function MepView() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: mep.faq.items.map((item) => ({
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
              {mep.hero.title}
            </h1>
            <p className={body}>{mep.hero.body}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="#upload">{mep.hero.primaryCta}</Button>
              <Button href="#upload" variant="secondary">
                {mep.hero.secondaryCta}
              </Button>
            </div>
            <p className="mt-3 max-w-[54ch] text-sm text-ink-soft">{mep.hero.note}</p>
            <dl className="mt-8 grid overflow-hidden rounded-xl border border-line bg-surface sm:grid-cols-2">
              {mep.hero.stats.map((stat) => (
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
              section="mep"
              slotId="hero-main"
              brief="Mechanical, electrical, and plumbing drawings spread on a desk for coordinated takeoff"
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
            <h2 className={heading}>{mep.overview.title}</h2>
            <p className={body}>{mep.overview.paragraphs[0]}</p>
            <p className={body}>{mep.overview.paragraphs[1]}</p>
          </div>
          <FramedImage
            section="mep"
            slotId="cover-plans"
            brief="Mechanical, electrical, and plumbing floor plans and schedules organized by discipline"
            ratio="4 / 3"
            sizes="(min-width: 1024px) 520px, 100vw"
          />
        </div>
        <DataTable caption={mep.overview.title} columns={mep.overview.columns} rows={mep.overview.rows} />
      </Section>

      <Section>
        <h2 className={heading}>{mep.mechanical.title}</h2>
        <p className={body}>{mep.mechanical.intro}</p>
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {mep.mechanical.subsections.map((sub) => (
            <article key={sub.heading} className="rounded-xl border border-line bg-surface p-6 shadow-[var(--shadow)]">
              <h3 className="font-heading text-lg font-semibold text-ink">{sub.heading}</h3>
              <p className="mt-3 text-sm leading-6 text-ink-soft">{sub.body}</p>
            </article>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-6 text-sm">
          {mep.mechanical.links.map((l) => (
            <Link key={l.href} href={l.href} className="font-semibold text-brand-strong hover:underline">
              {l.label} →
            </Link>
          ))}
        </div>
      </Section>

      <Section tint>
        <h2 className={heading}>{mep.electrical.title}</h2>
        <p className={body}>{mep.electrical.intro}</p>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {mep.electrical.subsections.map((sub) => (
            <article key={sub.heading} className="rounded-xl border border-line bg-surface p-6 shadow-[var(--shadow)]">
              <h3 className="font-heading text-lg font-semibold text-ink">{sub.heading}</h3>
              <p className="mt-3 text-sm leading-6 text-ink-soft">{sub.body}</p>
            </article>
          ))}
        </div>
        <p className="mt-6 text-sm">
          <Link href={mep.electrical.linkHref} className="font-semibold text-brand-strong hover:underline">
            {mep.electrical.linkLabel} →
          </Link>
        </p>
      </Section>

      <Section>
        <h2 className={heading}>{mep.plumbing.title}</h2>
        <p className={body}>{mep.plumbing.intro}</p>
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {mep.plumbing.subsections.map((sub) => (
            <article key={sub.heading} className="rounded-xl border border-line bg-surface p-6 shadow-[var(--shadow)]">
              <h3 className="font-heading text-lg font-semibold text-ink">{sub.heading}</h3>
              <p className="mt-3 text-sm leading-6 text-ink-soft">{sub.body}</p>
            </article>
          ))}
        </div>
        <p className="mt-6 text-sm">
          <Link href={mep.plumbing.linkHref} className="font-semibold text-brand-strong hover:underline">
            {mep.plumbing.linkLabel} →
          </Link>
        </p>
      </Section>

      <Section tint>
        <h2 className={heading}>{mep.relatedSystems.title}</h2>
        <p className={body}>{mep.relatedSystems.intro}</p>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {mep.relatedSystems.cards.map((card) => (
            <article key={card.title} className="rounded-xl border border-line bg-surface p-6 shadow-[var(--shadow)]">
              <h3 className="font-heading text-lg font-semibold text-ink">{card.title}</h3>
              <p className="mt-3 text-sm leading-6 text-ink-soft">{card.body}</p>
              {"href" in card && card.href ? (
                <p className="mt-3 text-sm">
                  <Link href={card.href} className="font-semibold text-brand-strong hover:underline">
                    {card.linkLabel} →
                  </Link>
                </p>
              ) : null}
            </article>
          ))}
        </div>
      </Section>

      <section className="bg-surface px-4 py-2 min-[480px]:px-6">
        <div className="mx-auto flex w-full max-w-[1240px] flex-col items-start gap-4 rounded-xl bg-accent px-6 py-8 md:flex-row md:items-center md:justify-between md:px-8">
          <p className="max-w-[38ch] font-heading text-xl font-semibold leading-snug text-ink lg:text-2xl">
            {mep.relatedSystems.prompt}
          </p>
          <Button href="#upload" variant="onYellow">
            {mep.relatedSystems.cta}
          </Button>
        </div>
      </section>

      <Section>
        <h2 className={heading}>{mep.takeoffVsEstimate.title}</h2>
        <p className={body}>{mep.takeoffVsEstimate.intro}</p>
        <DataTable
          caption={mep.takeoffVsEstimate.title}
          columns={mep.takeoffVsEstimate.columns}
          rows={mep.takeoffVsEstimate.rows}
        />
        <p className="mt-5 text-sm">
          <Link href={mep.takeoffVsEstimate.takeoffHref} className="font-semibold text-brand-strong hover:underline">
            {mep.takeoffVsEstimate.takeoffLinkLabel} →
          </Link>
        </p>
      </Section>

      <Section tint>
        <h2 className={heading}>{mep.measurementAndCoordination.title}</h2>
        <p className={body}>{mep.measurementAndCoordination.intro}</p>
        <DataTable
          caption={mep.measurementAndCoordination.title}
          columns={["Discipline", "Standard measurement units & takeoff outputs"]}
          rows={mep.measurementAndCoordination.measurementRows}
        />
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {mep.measurementAndCoordination.coordinationPoints.map((pt) => (
            <li key={pt} className="rounded-xl border border-line bg-surface p-5 text-sm leading-6 text-ink-soft shadow-[var(--shadow)]">
              {pt}
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <h2 className={heading}>{mep.projectTypes.title}</h2>
            <p className={body}>{mep.projectTypes.intro}</p>
          </div>
          <FramedImage
            section="mep"
            slotId="types-main"
            brief="Commercial mechanical room piping, ductwork, and electrical distribution panels"
            ratio="16 / 10"
            sizes="(min-width: 1024px) 460px, 100vw"
          />
        </div>
        <div className="mt-10 border-t border-line">
          {mep.projectTypes.groups.map((group) => (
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

      <Section tint>
        <h2 className={heading}>{mep.csiAndCodes.title}</h2>
        <p className={body}>{mep.csiAndCodes.intro}</p>
        <DataTable caption={mep.csiAndCodes.title} columns={mep.csiAndCodes.columns} rows={mep.csiAndCodes.rows} />
        <p className="mt-6 max-w-[72ch] text-sm text-ink-soft">{mep.csiAndCodes.note}</p>
      </Section>

      <Section>
        <h2 className={heading}>{mep.processAndTools.processTitle}</h2>
        <ol className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {mep.processAndTools.steps.map((s) => (
            <li key={s.step} className="rounded-xl border border-line bg-surface p-5 shadow-[var(--shadow)]">
              <p className="font-heading text-sm font-semibold tabular text-brand-strong">Step {s.step}</p>
              <h3 className="mt-2 font-heading text-lg font-semibold text-ink">{s.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink-soft">{s.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tint>
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <div>
            <h2 className={heading}>{mep.deliverablesAndInputs.deliverablesTitle}</h2>
            <dl className="mt-6 border-t border-line">
              {mep.deliverablesAndInputs.deliverables.map((item) => (
                <div key={item.title} className="border-b border-line py-3">
                  <dt className="font-semibold text-ink">{item.title}</dt>
                  <dd className="text-sm text-ink-soft">{item.body}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className={heading}>{mep.deliverablesAndInputs.inputsTitle}</h2>
            <dl className="mt-6 border-t border-line">
              {mep.deliverablesAndInputs.inputGroups.map((g) => (
                <div key={g.label} className="border-b border-line py-3">
                  <dt className="font-semibold text-ink">{g.label}</dt>
                  <dd className="text-sm text-ink-soft">{g.items}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <h2 className={heading}>{mep.pricingAndCoverage.pricingTitle}</h2>
            <p className={body}>{mep.pricingAndCoverage.pricingIntro}</p>
            <DataTable
              caption={mep.pricingAndCoverage.pricingTitle}
              columns={["Quote factor", "Why it matters"]}
              rows={mep.pricingAndCoverage.factors}
            />
            <p className="mt-5 text-sm">
              <Link href={mep.pricingAndCoverage.pricingHref} className="font-semibold text-brand-strong hover:underline">
                {mep.pricingAndCoverage.pricingLinkLabel} →
              </Link>
            </p>
          </div>
          <div className="rounded-xl border border-line bg-surface-tint p-6">
            <h2 className="font-heading text-2xl font-semibold text-ink">{mep.pricingAndCoverage.coverageTitle}</h2>
            <p className="mt-4 text-sm leading-6 text-ink-soft">{mep.pricingAndCoverage.coverageBody}</p>
            <div className="mt-6">
              <UsMap />
            </div>
          </div>
        </div>
      </Section>

      <Section tint>
        <h2 className={heading}>{mep.faq.title}</h2>
        <div className="mt-8">
          <MepFaq />
        </div>
      </Section>

      <RelatedLinks cluster="mep" excludePath="/mep-estimating-services/" />

      <Section tint id="upload">
        <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className={heading}>{mep.finalCta.title}</h2>
            <p className={body}>{mep.finalCta.body}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="#upload">{mep.finalCta.primaryCta}</Button>
              <Button href="#upload" variant="secondary">
                {mep.finalCta.secondaryCta}
              </Button>
            </div>
            <p className="mt-3 text-sm text-ink-soft">{mep.finalCta.note}</p>
          </div>
          <UploadForm />
        </div>
      </Section>
    </>
  );
}
