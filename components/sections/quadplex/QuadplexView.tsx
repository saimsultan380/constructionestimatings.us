import { quadplex } from "@/content/quadplex";
import { Button } from "@/components/ui/Button";
import { FramedImage } from "@/components/ui/FramedImage";
import { Section } from "@/components/ui/Section";
import { UploadForm } from "@/components/sections/UploadForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { RelatedLinks } from "@/components/sections/RelatedLinks";
import { QuadplexFaq } from "@/components/sections/quadplex/QuadplexFaq";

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

export function QuadplexView() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: quadplex.faq.items.map((item) => ({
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
              {quadplex.hero.title}
            </h1>
            <p className={body}>{quadplex.hero.body}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="#upload">{quadplex.hero.primaryCta}</Button>
              <Button href="#upload" variant="secondary">
                {quadplex.hero.secondaryCta}
              </Button>
            </div>
            <p className="mt-3 max-w-[48ch] text-sm text-ink-soft">{quadplex.hero.note}</p>
            <dl className="mt-8 grid overflow-hidden rounded-xl border border-line bg-surface sm:grid-cols-2">
              {quadplex.hero.stats.map((stat) => (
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
              section="quadplex"
              slotId="hero-main"
              brief="Multi-family residential fourplex under framing construction with four distinct unit entrances"
              ratio="4 / 3"
              priority
              sizes="(min-width: 1024px) 480px, 100vw"
            />
          </div>
        </div>
      </section>

      <Section tint>
        <h2 className={heading}>{quadplex.costSummary.title}</h2>
        <p className={body}>{quadplex.costSummary.intro}</p>
        <DataTable
          caption={quadplex.costSummary.title}
          columns={quadplex.costSummary.columns}
          rows={quadplex.costSummary.rows}
        />
      </Section>

      <Section>
        <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <h2 className={heading}>{quadplex.phaseBreakdown.title}</h2>
            <p className={body}>{quadplex.phaseBreakdown.intro}</p>
            <DataTable
              caption={quadplex.phaseBreakdown.title}
              columns={quadplex.phaseBreakdown.columns}
              rows={quadplex.phaseBreakdown.rows}
            />
          </div>
          <FramedImage
            section="quadplex"
            slotId="cover-plans"
            brief="Architectural fourplex floor plans with unit layouts and structural notes"
            ratio="4 / 3"
            sizes="(min-width: 1024px) 520px, 100vw"
          />
        </div>
      </Section>

      <Section tint>
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <div>
            <h2 className={heading}>{quadplex.whatIsAQuadplex.title}</h2>
            {quadplex.whatIsAQuadplex.paragraphs.map((p, i) => (
              <p key={i} className={body}>{p}</p>
            ))}
          </div>
          <div className="rounded-xl border border-line bg-surface p-6 shadow-[var(--shadow)]">
            <h3 className="font-heading text-lg font-semibold text-ink">Advantages of Quadplex Construction</h3>
            <ul className="mt-4 space-y-3">
              {quadplex.whatIsAQuadplex.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-sm text-ink-soft">
                  <span className="font-bold text-brand-strong">✓</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className={heading}>{quadplex.costFactors.title}</h2>
            <p className={body}>{quadplex.costFactors.intro}</p>
            <DataTable
              caption={quadplex.costFactors.title}
              columns={quadplex.costFactors.columns}
              rows={quadplex.costFactors.rows}
            />
          </div>
          <FramedImage
            section="quadplex"
            slotId="types-main"
            brief="Modern two-story townhouse quadplex multi-family development"
            ratio="16 / 10"
            sizes="(min-width: 1024px) 460px, 100vw"
          />
        </div>
      </Section>

      <Section tint>
        <h2 className={heading}>{quadplex.takeoffServices.title}</h2>
        <p className={body}>{quadplex.takeoffServices.intro}</p>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {quadplex.takeoffServices.items.map((item) => (
            <div key={item.title} className="rounded-xl border border-line bg-surface p-6 shadow-[var(--shadow)]">
              <h3 className="font-heading text-lg font-semibold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <h2 className={heading}>{quadplex.faq.title}</h2>
        <div className="mt-8">
          <QuadplexFaq />
        </div>
      </Section>

      <RelatedLinks cluster="residential" excludePath="/cost-to-build-a-quadplex/" tint />

      <Section id="upload">
        <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className={heading}>{quadplex.finalCta.title}</h2>
            <p className={body}>{quadplex.finalCta.body}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="#upload">{quadplex.finalCta.primaryCta}</Button>
              <Button href="#upload" variant="secondary">
                {quadplex.finalCta.secondaryCta}
              </Button>
            </div>
            <p className="mt-3 text-sm text-ink-soft">{quadplex.finalCta.note}</p>
          </div>
          <UploadForm />
        </div>
      </Section>
    </>
  );
}
