import { pricing } from "@/content/pricing";
import { Button } from "@/components/ui/Button";
import { FramedImage } from "@/components/ui/FramedImage";
import { Section } from "@/components/ui/Section";
import { UploadForm } from "@/components/sections/UploadForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { RelatedLinks } from "@/components/sections/RelatedLinks";
import { PricingFaq } from "@/components/sections/pricing/PricingFaq";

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

export function PricingView() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: pricing.faq.items.map((item) => ({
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
            <h1 className="font-heading text-[34px] font-semibold leading-[1.15] text-ink lg:text-[48px]">
              {pricing.hero.title}
            </h1>
            <p className={body}>{pricing.hero.body}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="#upload">{pricing.hero.primaryCta}</Button>
              <Button href="#tiers" variant="secondary">
                {pricing.hero.secondaryCta}
              </Button>
            </div>
            <p className="mt-3 max-w-[48ch] text-sm text-ink-soft">{pricing.hero.note}</p>
            <dl className="mt-8 grid overflow-hidden rounded-xl border border-line bg-surface sm:grid-cols-2">
              {pricing.hero.stats.map((stat) => (
                <div
                  key={stat.label}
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
              section="pricing"
              slotId="hero-main"
              brief="Construction estimator calculating material quantities with digital takeoff tools"
              ratio="4 / 3"
              priority
              sizes="(min-width: 1024px) 480px, 100vw"
            />
          </div>
        </div>
      </section>

      <Section id="tiers" tint>
        <h2 className={heading}>{pricing.tiers.title}</h2>
        <p className={body}>{pricing.tiers.intro}</p>
        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          {pricing.tiers.cards.map((card) => (
            <div
              key={card.name}
              className="flex flex-col justify-between rounded-xl border border-line bg-surface p-6 shadow-[var(--shadow)]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="font-heading text-xl font-semibold text-ink">{card.name}</h3>
                  <span className="rounded-full bg-brand-tint px-3 py-1 text-xs font-semibold text-brand-strong">
                    {card.badge}
                  </span>
                </div>
                <div className="mt-4">
                  <span className="font-heading text-3xl font-bold text-ink">{card.priceRange}</span>
                  <span className="ml-2 text-sm text-ink-soft">/ {card.period}</span>
                </div>
                <p className="mt-3 text-sm text-ink-soft">{card.description}</p>
                <ul className="mt-6 space-y-3 border-t border-line pt-6">
                  {card.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm text-ink">
                      <span className="font-bold text-brand-strong">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-8 border-t border-line pt-6">
                <Button href="#upload" className="w-full justify-center">
                  {card.cta}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className={heading}>{pricing.factors.title}</h2>
            <p className={body}>{pricing.factors.intro}</p>
            <DataTable
              caption={pricing.factors.title}
              columns={pricing.factors.columns}
              rows={pricing.factors.rows}
            />
          </div>
          <FramedImage
            section="pricing"
            slotId="cover-plans"
            brief="Detailed construction estimate spreadsheet with material and labor lines"
            ratio="4 / 3"
            sizes="(min-width: 1024px) 520px, 100vw"
          />
        </div>
      </Section>

      <Section tint>
        <h2 className={heading}>{pricing.deliverables.title}</h2>
        <p className={body}>{pricing.deliverables.intro}</p>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {pricing.deliverables.items.map((item) => (
            <div key={item.title} className="rounded-xl border border-line bg-surface p-6 shadow-[var(--shadow)]">
              <h3 className="font-heading text-lg font-semibold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <h2 className={heading}>{pricing.comparison.title}</h2>
        <p className={body}>{pricing.comparison.intro}</p>
        <DataTable
          caption={pricing.comparison.title}
          columns={pricing.comparison.columns}
          rows={pricing.comparison.rows}
        />
      </Section>

      <Section tint>
        <h2 className={heading}>{pricing.faq.title}</h2>
        <div className="mt-8">
          <PricingFaq />
        </div>
      </Section>

      <RelatedLinks cluster="commercial" excludePath="/pricing/" />

      <Section id="upload" tint>
        <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className={heading}>{pricing.finalCta.title}</h2>
            <p className={body}>{pricing.finalCta.body}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="#upload">{pricing.finalCta.primaryCta}</Button>
              <Button href="#upload" variant="secondary">
                {pricing.finalCta.secondaryCta}
              </Button>
            </div>
            <p className="mt-3 text-sm text-ink-soft">{pricing.finalCta.note}</p>
          </div>
          <UploadForm />
        </div>
      </Section>
    </>
  );
}
