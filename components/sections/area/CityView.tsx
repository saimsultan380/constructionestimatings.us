import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { UploadForm } from "@/components/sections/UploadForm";
import { JsonLd } from "@/components/seo/JsonLd";
import type { CityPage } from "@/content/cities";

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

export function CityView({ page }: { page: CityPage }) {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  if (page.rich) {
    const r = page.rich;
    return (
      <>
        <JsonLd data={faqSchema} />
        <section className="border-b border-line bg-brand-tint py-14 md:py-[72px] lg:py-24">
          <div className="mx-auto w-full max-w-[1240px] px-4 min-[480px]:px-6">
            <p className="text-sm font-semibold text-brand-strong">
              <Link href={page.parentHref} className="hover:underline">
                {page.parentLabel}
              </Link>
            </p>
            <h1 className="mt-3 max-w-[22ch] font-heading text-[34px] font-semibold leading-[1.15] text-ink lg:text-[48px]">
              {page.heroTitle}
            </h1>
            <p className={body}>{page.heroBody}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="#upload">{page.upload}</Button>
              <Button href="#upload" variant="secondary">
                Get a Free Quote
              </Button>
            </div>
            <p className="mt-3 max-w-[60ch] text-sm text-ink-soft">{page.note}</p>
            <dl className="mt-8 grid max-w-[820px] overflow-hidden rounded-xl border border-line bg-surface sm:grid-cols-4">
              {[
                { value: "24 to 48 hrs", label: "typical turnaround" },
                { value: "All Trades", label: "CSI Divisions 02 to 33" },
                { value: `${page.city} ZIPs`, label: "localized pricing" },
                { value: "$0", label: "free quote first" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="border-b border-line px-4 py-4 last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0"
                >
                  <dt className="font-heading text-xl font-semibold tabular text-ink">{stat.value}</dt>
                  <dd className="mt-1 text-xs text-ink-soft">{stat.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <Section>
          <h2 className={heading}>{r.supportTitle}</h2>
          <p className="mt-4 max-w-[74ch] rounded-xl border border-line bg-brand-tint p-5 text-base leading-[1.6] text-ink">
            {r.supportAnswer}
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {r.supportBullets.map((item) => (
              <li key={item} className="flex items-start gap-2.5 rounded-lg border border-line bg-surface-tint p-4 text-sm leading-[1.55] text-ink-soft">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm text-ink-soft">
            Looking for broader statewide coverage? Review our{" "}
            <Link href={page.parentHref} className="font-semibold text-brand underline underline-offset-4 hover:text-ink">
              {page.parentLabel}
            </Link>{" "}
            hub for state-level licensing and code context.
          </p>
        </Section>

        <Section tint>
          <h2 className={heading}>{r.servicesTitle}</h2>
          <p className={body}>{r.servicesIntro}</p>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {r.serviceCards.map((card) => (
              <div key={card.title} className="rounded-xl border border-line bg-surface p-5">
                <h3 className="font-heading text-lg font-semibold text-ink">{card.title}</h3>
                <p className="mt-2 text-sm leading-[1.6] text-ink-soft">{card.body}</p>
                {card.linkHref && (
                  <Link
                    href={card.linkHref}
                    className="mt-3 inline-block text-sm font-semibold text-brand underline underline-offset-4 hover:text-ink"
                  >
                    {card.linkText}
                  </Link>
                )}
              </div>
            ))}
          </div>
        </Section>

        <Section>
          <h2 className={heading}>{r.projectTypesTitle}</h2>
          <p className={body}>{r.projectTypesIntro}</p>
          <DataTable
            caption={`${page.city} residential, commercial, and industrial estimating scopes`}
            columns={["Project Sector", "Typical Project Types", "Estimating Focus"]}
            rows={r.projectRows}
          />
        </Section>

        <Section tint>
          <h2 className={heading}>{page.factsTitle}</h2>
          <p className={body}>
            We apply local {page.city} conditions only when your submitted drawings, specifications, or geotechnical reports require them.
          </p>
          <DataTable
            caption={`${page.city} local building factors affecting estimates`}
            columns={["Factor", `What Applies in ${page.city}`]}
            rows={page.facts.map((fact) => [fact.label, fact.body])}
          />
          <h3 className="mt-10 font-heading text-2xl font-semibold text-ink">{r.costFactorsTitle}</h3>
          <p className={body}>{r.costFactorsIntro}</p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {r.costFactorsBullets.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm leading-[1.6] text-ink-soft">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section>
          <h2 className={heading}>{r.takeoffVsEstimateTitle}</h2>
          <p className={body}>{r.takeoffVsEstimateIntro}</p>
          <DataTable
            caption="Quantity takeoff vs complete construction cost estimate"
            columns={["Estimate Component", "Quantity Takeoff Only", "Complete Cost Estimate"]}
            rows={r.takeoffComparisonRows}
          />
          <p className="mt-5 text-sm text-ink-soft">
            Need quantities without labor pricing? Explore our{" "}
            <Link href="/construction-takeoff-services/" className="font-semibold text-brand underline underline-offset-4 hover:text-ink">
              construction takeoff services
            </Link>{" "}
            for pure material counts and measurements.
          </p>
        </Section>

        <Section tint>
          <h2 className={heading}>{r.tradesTitle}</h2>
          <p className={body}>{r.tradesIntro}</p>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {r.tradeGroups.map((group) => (
              <div key={group.title} className="rounded-xl border border-line bg-surface p-6">
                <h3 className="font-heading text-xl font-semibold text-ink">{group.title}</h3>
                <p className="mt-2 text-sm leading-[1.6] text-ink-soft">{group.body}</p>
                <p className="mt-4 text-sm leading-[1.7] text-ink-soft">
                  Related trades:{" "}
                  {group.links.map((lnk, idx) => (
                    <span key={lnk.href}>
                      {idx > 0 ? ", " : ""}
                      <Link href={lnk.href} className="font-semibold text-brand underline underline-offset-4 hover:text-ink">
                        {lnk.label}
                      </Link>
                    </span>
                  ))}
                  .
                </p>
              </div>
            ))}
          </div>
        </Section>

        <Section>
          <div className="grid gap-10 lg:grid-cols-2">
            <div className="rounded-xl border border-line bg-surface-tint p-6">
              <h2 className="font-heading text-2xl font-semibold text-ink">{r.checklistTitle}</h2>
              <p className="mt-2 text-sm leading-[1.6] text-ink-soft">{r.checklistIntro}</p>
              <ul className="mt-4 space-y-2.5">
                {r.checklistItems.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-[1.6] text-ink-soft">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-line bg-surface-tint p-6">
              <h2 className="font-heading text-2xl font-semibold text-ink">{r.deliverablesTitle}</h2>
              <ul className="mt-4 space-y-2.5">
                {r.deliverablesItems.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-[1.6] text-ink-soft">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <h3 className="mt-6 font-heading text-lg font-semibold text-ink">How Remote Estimating Works</h3>
              <p className="mt-2 text-sm leading-[1.6] text-ink-soft">
                Upload plans digitally, approve your free quote, and receive a second-estimator-checked Excel and PDF package built in Bluebeam Revu, PlanSwift, On-Screen Takeoff, or STACK using RSMeans data, CostWorks, or your own crew rates within 24 to 48 hours for typical bids.
              </p>
            </div>
          </div>
        </Section>

        <Section tint>
          <h2 className={heading}>{r.remoteTitle}</h2>
          <p className={body}>{r.remoteBody}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {r.audiences.map((item) => (
              <li key={item} className="rounded-lg border border-line bg-surface px-3.5 py-2 text-sm font-semibold text-ink">
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-ink-soft">
            Bidding in nearby markets? Compare our{" "}
            {page.siblings.map((sibling, idx) => (
              <span key={sibling.href}>
                {idx > 0 ? ", " : ""}
                <Link href={sibling.href} className="font-semibold text-brand underline underline-offset-4 hover:text-ink">
                  {sibling.title}
                </Link>
              </span>
            ))}{" "}
            estimating pages.
          </p>
        </Section>

        <Section>
          <h2 className={heading}>{page.city} Construction Estimating FAQs</h2>
          <dl className="mt-8 divide-y divide-line border-y border-line">
            {page.faq.map((item) => (
              <div key={item.question} className="py-5">
                <dt className="font-heading text-lg font-semibold text-ink">{item.question}</dt>
                <dd className="mt-2 max-w-[70ch] text-sm leading-[1.65] text-ink-soft lg:text-base">{item.answer}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section tint id="upload">
          <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <h2 className={heading}>{page.ctaTitle}</h2>
              <p className={body}>{page.ctaBody}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button href="#upload">{page.upload}</Button>
                <Button href="/pricing/" variant="secondary">
                  View Pricing Options
                </Button>
              </div>
            </div>
            <UploadForm />
          </div>
        </Section>
      </>
    );
  }

  return (
    <>
      <JsonLd data={faqSchema} />
      <section className="border-b border-line bg-brand-tint py-14 md:py-[72px] lg:py-24">
        <div className="mx-auto w-full max-w-[1240px] px-4 min-[480px]:px-6">
          <p className="text-sm font-semibold text-brand-strong">
            <Link href={page.parentHref} className="hover:underline">
              {page.parentLabel}
            </Link>
          </p>
          <h1 className="mt-3 max-w-[18ch] font-heading text-[36px] font-semibold leading-[1.15] text-ink lg:text-[52px]">
            {page.heroTitle}
          </h1>
          <p className={body}>{page.heroBody}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href="#upload">{page.upload}</Button>
            <Button href="#upload" variant="secondary">
              Get a Free Quote
            </Button>
          </div>
          <p className="mt-3 max-w-[52ch] text-sm text-ink-soft">{page.note}</p>
        </div>
      </section>

      <Section>
        <h2 className={heading}>{page.answerTitle}</h2>
        <p className={body}>{page.answer}</p>
      </Section>

      <Section tint>
        <h2 className={heading}>{page.factsTitle}</h2>
        <p className={body}>We use these local conditions only when your drawings or the bid documents show them.</p>
        <div className="mt-8 overflow-hidden rounded-xl border border-line shadow-[var(--shadow)]">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-surface">
              <tr>
                <th className="border-b border-line px-4 py-3 font-heading text-base">Factor</th>
                <th className="border-b border-line px-4 py-3 font-heading text-base">What applies here</th>
              </tr>
            </thead>
            <tbody>
              {page.facts.map((fact) => (
                <tr key={fact.label} className="border-b border-line last:border-b-0">
                  <th className="px-4 py-3 align-top font-semibold text-ink">{fact.label}</th>
                  <td className="px-4 py-3 text-ink-soft">{fact.body}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section>
        <h2 className={heading}>How We Estimate</h2>
        <p className={body}>We measure the set, then we price the {page.city} ZIP code.</p>
        <ol className="mt-8 grid gap-4 sm:grid-cols-4">
          {[
            ["Read the set", "Plans, specs, addenda"],
            ["Measure", "Counts, lengths, areas"],
            ["Price the ZIP", "Labor and material"],
            ["Second check", "Excel and PDF"],
          ].map(([label, note], index) => (
            <li key={label} className="border-t border-line pt-3">
              <p className="text-sm font-semibold text-brand-strong">{index + 1}</p>
              <p className="mt-1 font-heading font-semibold">{label}</p>
              <p className="text-sm text-ink-soft">{note}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tint>
        <h2 className={heading}>Services {page.city} Bids Ask For</h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {page.services.map((service) => (
            <li key={service.href} className="border border-line bg-surface p-4">
              <Link href={service.href} className="font-heading font-semibold text-ink hover:text-brand-strong hover:underline">
                {service.title}
              </Link>
              <p className="mt-2 text-sm text-ink-soft">{service.note}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <h2 className={heading}>Who Hires Us in {page.city}</h2>
        <p className={body}>We serve contractor types. We do not name clients or claim a {page.city} office.</p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {["General contractors", "Trade contractors", "Builders", "Developers", "Estimators for hire"].map((item) => (
            <li key={item} className="border border-line bg-surface-tint px-3 py-2 text-sm font-semibold">
              {item}
            </li>
          ))}
        </ul>
        <h2 className={`${heading} mt-12`}>Nearby Cities</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-3">
          {page.siblings.map((sibling) => (
            <li key={sibling.href}>
              <Link href={sibling.href} className="font-semibold text-ink hover:text-brand-strong hover:underline">
                {sibling.title}
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section tint>
        <h2 className={heading}>{page.city} Estimating FAQs</h2>
        <dl className="mt-8 divide-y divide-line border-y border-line">
          {page.faq.map((item) => (
            <div key={item.question} className="py-4">
              <dt className="font-heading text-lg font-semibold">{item.question}</dt>
              <dd className="mt-2 max-w-[68ch] text-ink-soft">{item.answer}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="upload">
        <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className={heading}>{page.ctaTitle}</h2>
            <p className={body}>{page.ctaBody}</p>
          </div>
          <UploadForm />
        </div>
      </Section>
    </>
  );
}
