import Link from "next/link";
import { plumbing } from "@/content/plumbing";
import { Button } from "@/components/ui/Button";
import { FramedImage } from "@/components/ui/FramedImage";
import { Section } from "@/components/ui/Section";
import { UsMap } from "@/components/graphics/UsMap";
import { UploadForm } from "@/components/sections/UploadForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { PlumbingFaq } from "@/components/sections/plumbing/PlumbingFaq";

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

export function PlumbingView() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: plumbing.faq.items.map((item) => ({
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
              {plumbing.hero.title}
            </h1>
            <p className={body}>{plumbing.hero.body}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="#upload">{plumbing.hero.primaryCta}</Button>
              <Button href="#upload" variant="secondary">
                {plumbing.hero.secondaryCta}
              </Button>
            </div>
            <p className="mt-3 max-w-[54ch] text-sm text-ink-soft">{plumbing.hero.note}</p>
            <dl className="mt-8 grid overflow-hidden rounded-xl border border-line bg-surface sm:grid-cols-2">
              {plumbing.hero.stats.map((stat) => (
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
              section="plumbing"
              slotId="hero-main"
              alt="Plumbing estimating takeoff of domestic water, DWV piping, and fixture schedules"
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
            section="plumbing"
            slotId="cover-plans"
            alt="Marked-up commercial plumbing drawings highlighting water supply, waste, and vent runs"
            width={560}
            height={420}
            sizes="(min-width: 1024px) 460px, 100vw"
            className="w-full"
          />
          <div>
            <h2 className={heading}>{plumbing.summary.title}</h2>
            <p className="mt-4 rounded-xl border border-line bg-brand-tint p-5 text-base leading-[1.6] text-ink">
              {plumbing.summary.directAnswer}
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {plumbing.summary.distinctions.map((item) => (
                <div key={item.title} className="rounded-xl border border-line bg-surface-tint p-5">
                  <h3 className="font-heading text-lg font-semibold text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-[1.6] text-ink-soft">{item.body}</p>
                  <Link
                    href={item.linkHref}
                    className="mt-3 inline-block text-sm font-semibold text-brand underline underline-offset-4 hover:text-ink"
                  >
                    {item.linkText}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section tone="tint">
        <h2 className={heading}>{plumbing.methods.title}</h2>
        <p className={body}>{plumbing.methods.intro}</p>
        <DataTable
          caption="Plumbing estimating methods and stages"
          columns={plumbing.methods.columns}
          rows={plumbing.methods.rows}
        />
        <p className="mt-5 max-w-[68ch] text-sm leading-[1.6] text-ink-soft">{plumbing.methods.note}</p>
        <div className="mt-6 rounded-xl border border-line bg-surface p-6">
          <p className="text-base leading-[1.6] text-ink">{plumbing.methods.example}</p>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-4">
            <p className="text-sm font-semibold text-ink">{plumbing.methods.prompt}</p>
            <Button href="#upload">{plumbing.methods.cta}</Button>
          </div>
        </div>
      </Section>

      <Section tone="surface">
        <h2 className={heading}>{plumbing.systems.title}</h2>
        <p className={body}>{plumbing.systems.intro}</p>
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {plumbing.systems.cards.map((card) => (
            <div key={card.title} className="rounded-xl border border-line bg-surface-tint p-5">
              <h3 className="font-heading text-lg font-semibold text-ink">{card.title}</h3>
              <p className="mt-2 text-sm leading-[1.6] text-ink-soft">{card.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="tint">
        <h2 className={heading}>{plumbing.projectTypes.title}</h2>
        <p className={body}>{plumbing.projectTypes.intro}</p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {plumbing.projectTypes.cards.map((card) => (
            <div key={card.title} className="rounded-xl border border-line bg-surface p-6">
              <h3 className="font-heading text-xl font-semibold text-ink">{card.title}</h3>
              <p className="mt-2 text-sm leading-[1.6] text-ink-soft">{card.body}</p>
              <Link
                href={card.linkHref}
                className="mt-3 inline-block text-sm font-semibold text-brand underline underline-offset-4 hover:text-ink"
              >
                {card.linkText}
              </Link>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="surface">
        <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <h2 className={heading}>{plumbing.deliverables.title}</h2>
            <p className={body}>{plumbing.deliverables.intro}</p>
            <DataTable
              caption="Plumbing estimate deliverables"
              columns={plumbing.deliverables.columns}
              rows={plumbing.deliverables.rows}
            />
          </div>
          <FramedImage
            section="plumbing"
            slotId="types-main"
            alt="Plumbing cost estimate Excel workbook and fixture schedule takeoff deliverable"
            width={520}
            height={420}
            sizes="(min-width: 1024px) 420px, 100vw"
            className="w-full"
          />
        </div>
      </Section>

      <Section tone="tint">
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <div>
            <h2 className={heading}>{plumbing.checklist.title}</h2>
            <p className={body}>{plumbing.checklist.intro}</p>
            <ul className="mt-6 space-y-3">
              {plumbing.checklist.items.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-[1.6] text-ink-soft">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-line bg-surface p-6">
            <h2 className="font-heading text-2xl font-semibold text-ink">{plumbing.pricingAndTurnaround.title}</h2>
            {plumbing.pricingAndTurnaround.paragraphs.map((p) => (
              <p key={p} className="mt-3 text-sm leading-[1.65] text-ink-soft">
                {p}
              </p>
            ))}
            <p className="mt-4 border-t border-line pt-4 text-xs leading-[1.6] text-ink-soft">
              {plumbing.pricingAndTurnaround.toolsNote}
            </p>
            <div className="mt-4">
              <UsMap />
            </div>
          </div>
        </div>
      </Section>

      <PlumbingFaq />

      <Section tone="tint">
        <div className="rounded-2xl border border-line bg-surface p-8 text-center lg:p-12">
          <h2 className="font-heading text-[28px] font-semibold leading-[1.15] text-ink lg:text-[36px]">
            {plumbing.finalCta.title}
          </h2>
          <p className="mx-auto mt-4 max-w-[60ch] text-base leading-[1.6] text-ink-soft">{plumbing.finalCta.body}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button href="#upload">{plumbing.finalCta.primaryCta}</Button>
            <Button href="/pricing/" variant="secondary">
              {plumbing.finalCta.secondaryCta}
            </Button>
          </div>
        </div>
      </Section>

      <UploadForm id="upload" />
    </>
  );
}
