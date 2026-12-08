import { bowlingAlley } from "@/content/bowling-alley";
import { Button } from "@/components/ui/Button";
import { FramedImage } from "@/components/ui/FramedImage";
import { Section } from "@/components/ui/Section";
import { UploadForm } from "@/components/sections/UploadForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { RelatedLinks } from "@/components/sections/RelatedLinks";
import { BowlingAlleyFaq } from "@/components/sections/bowling-alley/BowlingAlleyFaq";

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

export function BowlingAlleyView() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: bowlingAlley.faq.items.map((item) => ({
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
              {bowlingAlley.hero.title}
            </h1>
            <p className={body}>{bowlingAlley.hero.body}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="#upload">{bowlingAlley.hero.primaryCta}</Button>
              <Button href="#upload" variant="secondary">
                {bowlingAlley.hero.secondaryCta}
              </Button>
            </div>
            <p className="mt-3 max-w-[48ch] text-sm text-ink-soft">{bowlingAlley.hero.note}</p>
            <dl className="mt-8 grid overflow-hidden rounded-xl border border-line bg-surface sm:grid-cols-2">
              {bowlingAlley.hero.stats.map((stat) => (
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
              section="bowling-alley"
              slotId="hero-main"
              brief="Commercial bowling alley construction with synthetic lanes and pinsetters"
              ratio="4 / 3"
              priority
              sizes="(min-width: 1024px) 480px, 100vw"
            />
          </div>
        </div>
      </section>

      <Section tint>
        <h2 className={heading}>{bowlingAlley.costSummary.title}</h2>
        <p className={body}>{bowlingAlley.costSummary.intro}</p>
        <DataTable
          caption={bowlingAlley.costSummary.title}
          columns={bowlingAlley.costSummary.columns}
          rows={bowlingAlley.costSummary.rows}
        />
      </Section>

      <Section>
        <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <h2 className={heading}>{bowlingAlley.laneEquipmentBreakdown.title}</h2>
            <p className={body}>{bowlingAlley.laneEquipmentBreakdown.intro}</p>
            <DataTable
              caption={bowlingAlley.laneEquipmentBreakdown.title}
              columns={bowlingAlley.laneEquipmentBreakdown.columns}
              rows={bowlingAlley.laneEquipmentBreakdown.rows}
            />
          </div>
          <FramedImage
            section="bowling-alley"
            slotId="cover-plans"
            brief="Architectural floor plans and mechanical layouts for bowling center buildout"
            ratio="4 / 3"
            sizes="(min-width: 1024px) 520px, 100vw"
          />
        </div>
      </Section>

      <Section tint>
        <h2 className={heading}>{bowlingAlley.constructionScope.title}</h2>
        <p className={body}>{bowlingAlley.constructionScope.intro}</p>
        <DataTable
          caption={bowlingAlley.constructionScope.title}
          columns={bowlingAlley.constructionScope.columns}
          rows={bowlingAlley.constructionScope.rows}
        />
      </Section>

      <Section>
        <div className="grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className={heading}>{bowlingAlley.spaceRequirements.title}</h2>
            <p className={body}>{bowlingAlley.spaceRequirements.intro}</p>
            <ul className="mt-6 space-y-3">
              {bowlingAlley.spaceRequirements.points.map((point) => (
                <li key={point} className="flex items-start gap-3 rounded-lg border border-line bg-surface p-4 text-sm font-medium text-ink shadow-[var(--shadow)]">
                  <span className="font-heading font-bold text-brand-strong">•</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
          <FramedImage
            section="bowling-alley"
            slotId="types-main"
            brief="Modern bowling center lounge with automated scoring monitors and ambient lighting"
            ratio="16 / 10"
            sizes="(min-width: 1024px) 460px, 100vw"
          />
        </div>
      </Section>

      <Section tint>
        <h2 className={heading}>{bowlingAlley.stringVsTraditional.title}</h2>
        <p className={body}>{bowlingAlley.stringVsTraditional.intro}</p>
        <DataTable
          caption={bowlingAlley.stringVsTraditional.title}
          columns={bowlingAlley.stringVsTraditional.columns}
          rows={bowlingAlley.stringVsTraditional.rows}
        />
      </Section>

      <Section>
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <div>
            <h2 className={heading}>{bowlingAlley.homeBowlingGuide.title}</h2>
            {bowlingAlley.homeBowlingGuide.paragraphs.map((p, i) => (
              <p key={i} className={body}>{p}</p>
            ))}
          </div>
          <div className="rounded-xl border border-line bg-brand-tint p-6 shadow-[var(--shadow)]">
            <h3 className="font-heading text-lg font-semibold text-ink">Popular In-Home Customizations</h3>
            <ul className="mt-4 space-y-3">
              {bowlingAlley.homeBowlingGuide.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-sm text-ink-soft">
                  <span className="font-bold text-brand-strong">✓</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tint>
        <h2 className={heading}>{bowlingAlley.takeoffServices.title}</h2>
        <p className={body}>{bowlingAlley.takeoffServices.intro}</p>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {bowlingAlley.takeoffServices.items.map((item) => (
            <div key={item.title} className="rounded-xl border border-line bg-surface p-6 shadow-[var(--shadow)]">
              <h3 className="font-heading text-lg font-semibold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <h2 className={heading}>{bowlingAlley.faq.title}</h2>
        <div className="mt-8">
          <BowlingAlleyFaq />
        </div>
      </Section>

      <RelatedLinks cluster="commercial" excludePath="/how-much-does-it-cost-to-build-a-bowling-alley/" tint />

      <Section id="upload">
        <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className={heading}>{bowlingAlley.finalCta.title}</h2>
            <p className={body}>{bowlingAlley.finalCta.body}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="#upload">{bowlingAlley.finalCta.primaryCta}</Button>
              <Button href="#upload" variant="secondary">
                {bowlingAlley.finalCta.secondaryCta}
              </Button>
            </div>
            <p className="mt-3 text-sm text-ink-soft">{bowlingAlley.finalCta.note}</p>
          </div>
          <UploadForm />
        </div>
      </Section>
    </>
  );
}
