import Link from "next/link";
import { mechanical } from "@/content/mechanical";
import { Button } from "@/components/ui/Button";
import { FramedImage } from "@/components/ui/FramedImage";
import { Section } from "@/components/ui/Section";
import { UsMap } from "@/components/graphics/UsMap";
import { UploadForm } from "@/components/sections/UploadForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { MechanicalFaq } from "@/components/sections/mechanical/MechanicalFaq";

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

export function MechanicalView() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: mechanical.faq.items.map((item) => ({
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
              {mechanical.hero.title}
            </h1>
            <p className={body}>{mechanical.hero.body}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="#upload">{mechanical.hero.primaryCta}</Button>
              <Button href="#upload" variant="secondary">
                {mechanical.hero.secondaryCta}
              </Button>
            </div>
            <p className="mt-3 max-w-[54ch] text-sm text-ink-soft">{mechanical.hero.note}</p>
            <dl className="mt-8 grid overflow-hidden rounded-xl border border-line bg-surface sm:grid-cols-2">
              {mechanical.hero.stats.map((stat) => (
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
              section="mechanical"
              slotId="hero-main"
              alt="Mechanical estimating takeoff of chillers, pumps, and hydronic piping on commercial plans"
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
            section="mechanical"
            slotId="cover-plans"
            alt="Marked-up mechanical room drawings showing boiler, pump, and header pipe measurements"
            width={560}
            height={420}
            sizes="(min-width: 1024px) 460px, 100vw"
            className="w-full"
          />
          <div>
            <h2 className={heading}>{mechanical.distinction.title}</h2>
            <p className={body}>{mechanical.distinction.intro}</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {mechanical.distinction.items.map((item) => (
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
        <h2 className={heading}>{mechanical.method.title}</h2>
        <p className={body}>{mechanical.method.intro}</p>
        <DataTable
          caption="Mechanical quantity takeoff methodology"
          columns={mechanical.method.columns}
          rows={mechanical.method.rows}
        />
        <p className="mt-5 max-w-[68ch] text-sm leading-[1.6] text-ink-soft">{mechanical.method.note}</p>
        <div className="mt-6 rounded-xl border border-line bg-surface p-6">
          <p className="text-base leading-[1.6] text-ink">{mechanical.method.example}</p>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-4">
            <p className="text-sm font-semibold text-ink">{mechanical.method.prompt}</p>
            <Button href="#upload">{mechanical.method.cta}</Button>
          </div>
        </div>
      </Section>

      <Section tone="surface">
        <h2 className={heading}>{mechanical.scopes.title}</h2>
        <p className={body}>{mechanical.scopes.intro}</p>
        <p className="mt-3 max-w-[68ch] text-sm leading-[1.6] text-ink-soft">
          Need thermal jacketing or duct-wrap quantities separated from bare pipe? See our{" "}
          <Link href="/insulation-estimating-services/" className="font-semibold text-brand underline underline-offset-4 hover:text-ink">
            insulation estimating services
          </Link>{" "}
          or{" "}
          <Link href="/duct-takeoff-services/" className="font-semibold text-brand underline underline-offset-4 hover:text-ink">
            duct takeoff services
          </Link>{" "}
          when your mechanical package includes airside distribution.
        </p>
        <div className="mt-8 space-y-8">
          {mechanical.scopes.groups.map((group) => (
            <div key={group.label}>
              <h3 className="font-heading text-xl font-semibold text-ink">{group.label}</h3>
              <div className="mt-4 grid gap-5 md:grid-cols-3">
                {group.items.map((item) => (
                  <div key={item.title} className="rounded-xl border border-line bg-surface-tint p-5">
                    <h4 className="font-heading text-lg font-semibold text-ink">{item.title}</h4>
                    <p className="mt-2 text-sm leading-[1.6] text-ink-soft">{item.body}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="tint">
        <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <h2 className={heading}>{mechanical.deliverables.title}</h2>
            <p className={body}>{mechanical.deliverables.intro}</p>
            <DataTable
              caption="Mechanical estimate deliverables"
              columns={mechanical.deliverables.columns}
              rows={mechanical.deliverables.rows}
            />
          </div>
          <FramedImage
            section="mechanical"
            slotId="types-main"
            alt="Mechanical estimate spreadsheet and color-coded piping takeoff deliverables"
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
            <h2 className={heading}>{mechanical.checklist.title}</h2>
            <p className={body}>{mechanical.checklist.intro}</p>
            <ul className="mt-6 space-y-3">
              {mechanical.checklist.items.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-[1.6] text-ink-soft">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={heading}>{mechanical.software.title}</h2>
            <p className={body}>{mechanical.software.intro}</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {mechanical.software.tools.map((tool) => (
                <div key={tool.name} className="rounded-xl border border-line bg-surface-tint p-4">
                  <h3 className="font-heading text-base font-semibold text-ink">{tool.name}</h3>
                  <p className="mt-1.5 text-sm leading-[1.55] text-ink-soft">{tool.role}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section tone="tint">
        <h2 className={heading}>{mechanical.process.title}</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {mechanical.process.steps.map((item) => (
            <div key={item.step} className="rounded-xl border border-line bg-surface p-6">
              <span className="font-heading text-sm font-semibold tracking-wider text-brand">STEP {item.step}</span>
              <h3 className="mt-2 font-heading text-xl font-semibold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-[1.6] text-ink-soft">{item.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="surface">
        <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <h2 className={heading}>{mechanical.customers.title}</h2>
            <p className={body}>{mechanical.customers.intro}</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {mechanical.customers.cards.map((card) => (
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
          </div>
          <div className="rounded-xl border border-line bg-surface-tint p-6">
            <h3 className="font-heading text-xl font-semibold text-ink">All 50 US States Covered Remotely</h3>
            <p className="mt-2 text-sm leading-[1.6] text-ink-soft">
              Labor and material pricing adjusts to your project ZIP code using RSMeans data, CostWorks, or your own crew rate sheet.
            </p>
            <div className="mt-4">
              <UsMap />
            </div>
          </div>
        </div>
      </Section>

      <MechanicalFaq />

      <Section tone="tint">
        <div className="rounded-2xl border border-line bg-surface p-8 text-center lg:p-12">
          <h2 className="font-heading text-[28px] font-semibold leading-[1.15] text-ink lg:text-[36px]">
            {mechanical.finalCta.title}
          </h2>
          <p className="mx-auto mt-4 max-w-[60ch] text-base leading-[1.6] text-ink-soft">{mechanical.finalCta.body}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button href="#upload">{mechanical.finalCta.primaryCta}</Button>
            <Button href="/pricing/" variant="secondary">
              {mechanical.finalCta.secondaryCta}
            </Button>
          </div>
        </div>
      </Section>

      <UploadForm id="upload" />
    </>
  );
}
