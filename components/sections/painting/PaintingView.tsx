import Link from "next/link";
import { painting } from "@/content/painting";
import { Button } from "@/components/ui/Button";
import { FramedImage } from "@/components/ui/FramedImage";
import { Section } from "@/components/ui/Section";
import { UsMap } from "@/components/graphics/UsMap";
import { UploadForm } from "@/components/sections/UploadForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { PaintingFaq } from "@/components/sections/painting/PaintingFaq";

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

export function PaintingView() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: painting.faq.items.map((item) => ({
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
              {painting.hero.title}
            </h1>
            <p className={body}>{painting.hero.body}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="#upload">{painting.hero.primaryCta}</Button>
              <Button href="#upload" variant="secondary">
                {painting.hero.secondaryCta}
              </Button>
            </div>
            <p className="mt-3 max-w-[56ch] text-sm text-ink-soft">{painting.hero.note}</p>
            <dl className="mt-8 grid overflow-hidden rounded-xl border border-line bg-surface sm:grid-cols-2">
              {painting.hero.stats.map((stat) => (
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
              section="painting"
              slotId="hero-main"
              brief="Paint roller applying architectural finish coat on an interior wall"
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
            <h2 className={heading}>{painting.overview.title}</h2>
            <p className={body}>
              Bidding paint jobs from gross floor-area rules of thumb hides the exact variables that make or break margin: 18-foot lobby ceilings, porous split-face CMU requiring heavy block filler, exposed open-web joists and fluted metal deck, multi-color accent walls, and hollow-metal door frames. Our commercial painting estimators cross-reference architectural floor plans, reflected ceiling plans, interior and exterior elevations, door schedules, and{" "}
              <Link href="/drywall-estimating-services/" className="font-medium text-brand-strong underline-offset-2 hover:underline">
                drywall and room finish schedules
              </Link>{" "}
              so every paintable surface is tied to its specified coating system.
            </p>
            <p className={body}>
              Whether you need a fast quantity-only paint takeoff service for new builds or full cost estimating for{" "}
              <Link href="/renovation-estimating-services/" className="font-medium text-brand-strong underline-offset-2 hover:underline">
                interior and exterior renovation scopes
              </Link>{" "}
              with prep hours, lift access,{" "}
              <Link href="/waterproofing-estimating-services/" className="font-medium text-brand-strong underline-offset-2 hover:underline">
                waterproofing sealers
              </Link>
              , and ZIP-code material pricing, every spreadsheet keeps net measured areas separate from waste, touch-up, and surface-prep allowances.
            </p>
          </div>
          <FramedImage
            section="painting"
            slotId="cover-plans"
            brief="Room finish schedule and elevation sheets calibrated for a paint takeoff"
            ratio="4 / 3"
            sizes="(min-width: 1024px) 520px, 100vw"
          />
        </div>
      </Section>

      <Section>
        <h2 className={heading}>{painting.scopes.title}</h2>
        <p className={body}>{painting.scopes.intro}</p>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {painting.scopes.groups.map((g) => (
            <article key={g.heading} className="rounded-xl border border-line bg-surface p-6 shadow-[var(--shadow)]">
              <h3 className="font-heading text-lg font-semibold text-ink">{g.heading}</h3>
              {g.heading === "Primers, Architectural Finishes & Protective Coatings" ? (
                <p className="mt-3 text-sm leading-6 text-ink-soft">
                  PVA drywall primers, masonry block fillers, stain-blockers, rust-inhibitive primers, acrylic/latex finishes (flat to gloss), alkyd/waterborne enamels, direct-to-metal (DTM), high-build elastomerics, two-part epoxies, aliphatic polyurethanes, zinc-rich primers, anti-graffiti coatings, concrete floor sealers (distinct from{" "}
                  <Link href="/flooring-estimating-services/" className="font-medium text-brand-strong underline-offset-2 hover:underline">
                    flooring takeoffs
                  </Link>
                  ), and specified intumescent coatings (separate from{" "}
                  <Link href="/fireproofing-estimating-services/" className="font-medium text-brand-strong underline-offset-2 hover:underline">
                    structural fireproofing
                  </Link>
                  ).
                </p>
              ) : (
                <p className="mt-3 text-sm leading-6 text-ink-soft">{g.body}</p>
              )}
            </article>
          ))}
        </div>
      </Section>

      <Section tint>
        <div className="grid gap-10 lg:grid-cols-[1.18fr_0.82fr] lg:items-start">
          <div>
            <h2 className={heading}>{painting.calculations.title}</h2>
            <p className={body}>{painting.calculations.intro}</p>
            <DataTable
              caption={painting.calculations.title}
              columns={painting.calculations.columns}
              rows={painting.calculations.rows}
            />
          </div>
          <aside className="rounded-xl border border-line bg-surface p-6 shadow-[var(--shadow)] lg:sticky lg:top-32">
            <h3 className="font-heading text-lg font-semibold text-brand-strong">{painting.calculations.exampleTitle}</h3>
            <p className="mt-3 text-sm leading-6 text-ink-soft">{painting.calculations.exampleBody}</p>
          </aside>
        </div>
      </Section>

      <section className="bg-surface px-4 py-2 min-[480px]:px-6">
        <div className="mx-auto flex w-full max-w-[1240px] flex-col items-start gap-4 rounded-xl bg-accent px-6 py-8 md:flex-row md:items-center md:justify-between md:px-8">
          <p className="max-w-[42ch] font-heading text-xl font-semibold leading-snug text-ink lg:text-2xl">
            {painting.calculations.prompt}
          </p>
          <Button href="#upload" variant="onYellow">
            {painting.calculations.cta}
          </Button>
        </div>
      </section>

      <Section>
        <h2 className={heading}>{painting.compareBids.title}</h2>
        <p className={body}>{painting.compareBids.intro}</p>
        <DataTable
          caption={painting.compareBids.title}
          columns={painting.compareBids.columns}
          rows={painting.compareBids.rows}
        />
      </Section>

      <Section tint>
        <h2 className={heading}>{painting.takeoffVsEstimate.title}</h2>
        <p className={body}>
          Order a quantity-only{" "}
          <Link href="/construction-takeoff-services/" className="font-medium text-brand-strong underline-offset-2 hover:underline">
            construction takeoff service
          </Link>{" "}
          when your estimating team wants to apply internal production rates and paint-store contract pricing, or choose a full painting cost estimate for complete material, labor, and equipment pricing.
        </p>
        <DataTable
          caption={painting.takeoffVsEstimate.title}
          columns={painting.takeoffVsEstimate.columns}
          rows={painting.takeoffVsEstimate.rows}
        />
      </Section>

      <Section>
        <h2 className={heading}>{painting.csiAndProjects.csiTitle}</h2>
        <p className={body}>{painting.csiAndProjects.csiIntro}</p>
        <DataTable
          caption={painting.csiAndProjects.csiTitle}
          columns={painting.csiAndProjects.csiColumns}
          rows={painting.csiAndProjects.csiRows}
        />

        <div className="mt-14 grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <h2 className={heading}>{painting.csiAndProjects.projectsTitle}</h2>
            <div className="mt-6 border-t border-line">
              {painting.csiAndProjects.projectGroups.map((g) => (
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
            section="painting"
            slotId="types-main"
            brief="Finished interior walls and architectural trim prepared for final paint inspection"
            ratio="16 / 10"
            sizes="(min-width: 1024px) 460px, 100vw"
          />
        </div>
      </Section>

      <Section tint>
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <div>
            <h2 className={heading}>{painting.deliverablesAndProcess.deliverablesTitle}</h2>
            <dl className="mt-6 border-t border-line">
              {painting.deliverablesAndProcess.deliverables.map((item) => (
                <div key={item.title} className="border-b border-line py-3">
                  <dt className="font-semibold text-ink">{item.title}</dt>
                  <dd className="mt-1 text-sm leading-6 text-ink-soft">{item.body}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className={heading}>{painting.deliverablesAndProcess.processTitle}</h2>
            <ul className="mt-6 space-y-4">
              {painting.deliverablesAndProcess.steps.map((s) => (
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
            <h2 className={heading}>{painting.pricingAndCoverage.pricingTitle}</h2>
            <p className={body}>
              Every submission receives a free quote before work starts. Fees follow our{" "}
              <Link href="/pricing/" className="font-medium text-brand-strong underline-offset-2 hover:underline">
                transparent per-project and monthly pricing
              </Link>{" "}
              based on drawing volume and finish complexity rather than a percentage of your painting bid.
            </p>
            <DataTable
              caption={painting.pricingAndCoverage.pricingTitle}
              columns={["Quote factor", "How it affects turnaround & fee"]}
              rows={painting.pricingAndCoverage.factors}
            />
          </div>
          <div className="rounded-xl border border-line bg-surface p-6 shadow-[var(--shadow)]">
            <h2 className="font-heading text-2xl font-semibold text-ink">{painting.pricingAndCoverage.coverageTitle}</h2>
            <p className="mt-4 text-sm leading-6 text-ink-soft">{painting.pricingAndCoverage.coverageBody}</p>
            <div className="mt-6">
              <UsMap />
            </div>
          </div>
        </div>
      </Section>

      <Section tint>
        <h2 className={heading}>{painting.faq.title}</h2>
        <div className="mt-8">
          <PaintingFaq />
        </div>
      </Section>

      <Section id="upload">
        <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className={heading}>{painting.finalCta.title}</h2>
            <p className={body}>{painting.finalCta.body}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="#upload">{painting.finalCta.primaryCta}</Button>
              <Button href="#upload" variant="secondary">
                {painting.finalCta.secondaryCta}
              </Button>
            </div>
            <p className="mt-3 text-sm text-ink-soft">{painting.finalCta.note}</p>
          </div>
          <UploadForm />
        </div>
      </Section>
    </>
  );
}
