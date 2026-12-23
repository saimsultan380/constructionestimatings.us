import Link from "next/link";
import { sitework } from "@/content/sitework";
import { Button } from "@/components/ui/Button";
import { FramedImage } from "@/components/ui/FramedImage";
import { Section } from "@/components/ui/Section";
import { UsMap } from "@/components/graphics/UsMap";
import { UploadForm } from "@/components/sections/UploadForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { SiteworkFaq } from "@/components/sections/sitework/SiteworkFaq";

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

export function SiteworkView() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: sitework.faq.items.map((item) => ({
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
              {sitework.hero.title}
            </h1>
            <p className={body}>{sitework.hero.body}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="#upload">{sitework.hero.primaryCta}</Button>
              <Button href="#upload" variant="secondary">
                {sitework.hero.secondaryCta}
              </Button>
            </div>
            <p className="mt-3 max-w-[54ch] text-sm text-ink-soft">{sitework.hero.note}</p>
            <dl className="mt-8 grid overflow-hidden rounded-xl border border-line bg-surface sm:grid-cols-2">
              {sitework.hero.stats.map((stat) => (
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
              section="sitework"
              slotId="hero-main"
              alt="Civil sitework estimating takeoff showing grading contours, storm utilities, and paving zones"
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
            section="sitework"
            slotId="cover-plans"
            alt="Marked-up civil grading and utility plan showing cut-and-fill limits and trench measurements"
            width={560}
            height={420}
            sizes="(min-width: 1024px) 460px, 100vw"
            className="w-full"
          />
          <div>
            <h2 className={heading}>{sitework.distinction.title}</h2>
            <p className={body}>{sitework.distinction.intro}</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {sitework.distinction.items.map((item) => (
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
        <h2 className={heading}>{sitework.cutAndFill.title}</h2>
        <p className={body}>{sitework.cutAndFill.intro}</p>
        <DataTable
          caption="Earthwork cut-and-fill and sitework measurement rules"
          columns={sitework.cutAndFill.columns}
          rows={sitework.cutAndFill.rows}
        />
        <p className="mt-5 max-w-[68ch] text-sm leading-[1.6] text-ink-soft">{sitework.cutAndFill.note}</p>
        <div className="mt-6 rounded-xl border border-line bg-surface p-6">
          <p className="text-base leading-[1.6] text-ink">{sitework.cutAndFill.example}</p>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-4">
            <p className="text-sm font-semibold text-ink">{sitework.cutAndFill.prompt}</p>
            <Button href="#upload">{sitework.cutAndFill.cta}</Button>
          </div>
        </div>
      </Section>

      <Section tone="surface">
        <h2 className={heading}>{sitework.scopes.title}</h2>
        <p className={body}>{sitework.scopes.intro}</p>
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {sitework.scopes.cards.map((card) => (
            <div key={card.title} className="rounded-xl border border-line bg-surface-tint p-5">
              <h3 className="font-heading text-lg font-semibold text-ink">{card.title}</h3>
              <p className="mt-2 text-sm leading-[1.6] text-ink-soft">{card.body}</p>
              {"linkHref" in card && card.linkHref && (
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
        <div className="mt-8 rounded-xl border border-line bg-brand-tint p-6">
          <h3 className="font-heading text-xl font-semibold text-ink">{sitework.schoolSection.title}</h3>
          <p className="mt-2 max-w-[72ch] text-sm leading-[1.65] text-ink-soft">{sitework.schoolSection.body}</p>
        </div>
      </Section>

      <Section tone="tint">
        <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <h2 className={heading}>{sitework.deliverables.title}</h2>
            <p className={body}>{sitework.deliverables.intro}</p>
            <DataTable
              caption="Sitework estimating deliverables"
              columns={sitework.deliverables.columns}
              rows={sitework.deliverables.rows}
            />
          </div>
          <FramedImage
            section="sitework"
            slotId="types-main"
            alt="Sitework estimate Excel workbook with itemized earthwork, utility, and paving quantities"
            width={520}
            height={420}
            sizes="(min-width: 1024px) 420px, 100vw"
            className="w-full"
          />
        </div>
      </Section>

      <Section tone="surface">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className={heading}>{sitework.checklist.title}</h2>
            <p className={body}>{sitework.checklist.intro}</p>
            <ul className="mt-6 space-y-3">
              {sitework.checklist.items.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-[1.6] text-ink-soft">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={heading}>{sitework.process.title}</h2>
            <div className="mt-6 space-y-4">
              {sitework.process.steps.map((item) => (
                <div key={item.step} className="rounded-xl border border-line bg-surface-tint p-5">
                  <span className="font-heading text-sm font-semibold tracking-wider text-brand">STEP {item.step}</span>
                  <h3 className="mt-1 font-heading text-lg font-semibold text-ink">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-[1.6] text-ink-soft">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section tone="tint">
        <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <h2 className={heading}>{sitework.customers.title}</h2>
            <p className={body}>{sitework.customers.intro}</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {sitework.customers.cards.map((card) => (
                <div key={card.title} className="rounded-xl border border-line bg-surface p-5">
                  <h3 className="font-heading text-lg font-semibold text-ink">{card.title}</h3>
                  <p className="mt-2 text-sm leading-[1.6] text-ink-soft">{card.body}</p>
                  {"linkHref" in card && card.linkHref && (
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
          </div>
          <div className="rounded-xl border border-line bg-surface p-6">
            <h3 className="font-heading text-xl font-semibold text-ink">All 50 US States Covered Remotely</h3>
            <p className="mt-2 text-sm leading-[1.6] text-ink-soft">
              Every estimate adjusts labor, equipment, and material rates to your project ZIP code using RSMeans data, CostWorks, or your own crew rates.
            </p>
            <div className="mt-4">
              <UsMap />
            </div>
          </div>
        </div>
      </Section>

      <SiteworkFaq />

      <Section tone="tint">
        <div className="rounded-2xl border border-line bg-surface p-8 text-center lg:p-12">
          <h2 className="font-heading text-[28px] font-semibold leading-[1.15] text-ink lg:text-[36px]">
            {sitework.finalCta.title}
          </h2>
          <p className="mx-auto mt-4 max-w-[60ch] text-base leading-[1.6] text-ink-soft">{sitework.finalCta.body}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button href="#upload">{sitework.finalCta.primaryCta}</Button>
            <Button href="/pricing/" variant="secondary">
              {sitework.finalCta.secondaryCta}
            </Button>
          </div>
        </div>
      </Section>

      <UploadForm id="upload" />
    </>
  );
}
