import Link from "next/link";
import { statePageHref } from "@/lib/internal-links";
import { texas } from "@/content/texas";
import { Button } from "@/components/ui/Button";
import { FramedImage } from "@/components/ui/FramedImage";
import { Section } from "@/components/ui/Section";
import { UsMap } from "@/components/graphics/UsMap";
import { UploadForm } from "@/components/sections/UploadForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { TexasFaq } from "@/components/sections/texas/TexasFaq";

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

export function TexasView() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: texas.faq.items.map((item) => ({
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
              {texas.hero.title}
            </h1>
            <p className={body}>{texas.hero.body}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="#upload">{texas.hero.primaryCta}</Button>
              <Button href="#upload" variant="secondary">
                {texas.hero.secondaryCta}
              </Button>
            </div>
            <p className="mt-3 max-w-[56ch] text-sm text-ink-soft">{texas.hero.note}</p>
            <dl className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {texas.hero.stats.map((stat) => (
                <div key={stat.label} className="border-t border-line pt-3">
                  <dt className="font-heading text-xl font-semibold text-ink">{stat.value}</dt>
                  <dd className="mt-1 text-sm text-ink-soft">{stat.label}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="min-w-0">
            <FramedImage
              section="texas"
              slotId="hero-main"
              brief="Texas commercial construction site with steel frame and crane under clear sky"
              ratio="4 / 3"
              priority
            />
          </div>
        </div>
      </section>

      <Section>
        <h2 className={heading}>{texas.answer.title}</h2>
        <p className={body}>{texas.answer.body}</p>
      </Section>

      <Section tint>
        <h2 className={heading}>{texas.locationPricing.title}</h2>
        <p className={body}>{texas.locationPricing.intro}</p>
        <DataTable
          caption={texas.locationPricing.title}
          columns={texas.locationPricing.columns}
          rows={texas.locationPricing.rows}
        />
      </Section>

      <Section>
        <h2 className={heading}>{texas.serviceTypes.title}</h2>
        <p className={body}>{texas.serviceTypes.intro}</p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {texas.serviceTypes.cards.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="group rounded-xl border border-line bg-surface p-5 shadow-[var(--shadow)] transition hover:border-brand"
            >
              <h3 className="font-heading text-base font-semibold text-ink group-hover:text-brand-strong">
                {card.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-ink-soft">{card.body}</p>
            </Link>
          ))}
        </div>
      </Section>

      <Section tint>
        <h2 className={heading}>{texas.trades.title}</h2>
        <p className={body}>{texas.trades.intro}</p>
        <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-3 lg:grid-cols-4">
          {texas.trades.items.map((trade) => (
            <li key={trade.href} className="border-b border-line py-2.5 text-sm">
              <Link href={trade.href} className="font-medium text-ink hover:text-brand-strong hover:underline">
                {trade.title}
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <h2 className={heading}>{texas.snapshot.title}</h2>
        <p className={body}>{texas.snapshot.intro}</p>
        <DataTable caption={texas.snapshot.title} columns={texas.snapshot.columns} rows={texas.snapshot.rows} />
      </Section>

      <Section tint>
        <h2 className={heading}>{texas.projects.title}</h2>
        <p className={body}>{texas.projects.intro}</p>
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {texas.projects.groups.map((group) => (
            <li key={group.title} className="rounded-xl border border-line bg-surface p-5 shadow-[var(--shadow)]">
              <h3 className="font-heading text-base font-semibold text-ink">{group.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink-soft">{group.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <div className="grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div>
            <h2 className={heading}>{texas.cities.title}</h2>
            <p className={body}>{texas.cities.intro}</p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {texas.cities.items.map((city) => (
                <li key={city.href} className="rounded-xl border border-line bg-surface p-4 shadow-[var(--shadow)]">
                  <Link href={city.href} className="font-heading text-base font-semibold text-brand-strong hover:underline">
                    {city.name} →
                  </Link>
                  <p className="mt-1 text-sm text-ink-soft">{city.note}</p>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm leading-6 text-ink-soft">{texas.cities.otherRegionsNote}</p>
          </div>
          <FramedImage
            section="texas"
            slotId="cover-plans"
            brief="Marked-up construction plans prepared for a Texas project takeoff"
            ratio="4 / 3"
            sizes="(min-width: 1024px) 520px, 100vw"
          />
        </div>
      </Section>

      <Section tint>
        <h2 className={heading}>{texas.steps.title}</h2>
        <p className={body}>{texas.steps.intro}</p>
        <ol className="mt-8 grid gap-6 md:grid-cols-3">
          {texas.steps.items.map((item) => (
            <li key={item.title} className="rounded-xl border border-line bg-surface p-6 shadow-[var(--shadow)]">
              <h3 className="font-heading text-lg font-semibold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink-soft">{item.body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <p className="font-heading text-lg font-semibold text-ink">{texas.steps.prompt}</p>
          <Button href="#upload">{texas.steps.cta}</Button>
        </div>
      </Section>

      <Section>
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <h2 className={heading}>{texas.documentsAndDeliverables.startTitle}</h2>
            <p className={body}>{texas.documentsAndDeliverables.startIntro}</p>
            <h3 className="mt-6 font-heading text-lg font-semibold">{texas.documentsAndDeliverables.drawingsLabel}</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-ink-soft">
              {texas.documentsAndDeliverables.drawings.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <h3 className="mt-6 font-heading text-lg font-semibold">{texas.documentsAndDeliverables.detailsLabel}</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-ink-soft">
              {texas.documentsAndDeliverables.details.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={heading}>{texas.documentsAndDeliverables.deliverablesTitle}</h2>
            <p className={body}>{texas.documentsAndDeliverables.deliverablesIntro}</p>
            <dl className="mt-6 border-t border-line">
              {texas.documentsAndDeliverables.deliverables.map((item) => (
                <div key={item.title} className="border-b border-line py-3">
                  <dt className="font-semibold text-ink">{item.title}</dt>
                  <dd className="mt-1 text-sm text-ink-soft">{item.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Section>

      <Section tint>
        <div className="grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div>
            <h2 className={heading}>{texas.pricingAndNearby.pricingTitle}</h2>
            <p className={body}>{texas.pricingAndNearby.pricingIntro}</p>
            <DataTable
              caption={texas.pricingAndNearby.pricingTitle}
              columns={texas.pricingAndNearby.columns}
              rows={texas.pricingAndNearby.rows}
            />
            <p className="mt-5 text-sm">
              <Link href={texas.pricingAndNearby.pricingHref} className="font-semibold text-brand-strong hover:underline">
                {texas.pricingAndNearby.pricingLinkLabel} →
              </Link>
            </p>
          </div>
          <div className="rounded-xl border border-line bg-surface p-6 shadow-[var(--shadow)]">
            <h2 className="font-heading text-2xl font-semibold text-ink">{texas.pricingAndNearby.nearbyTitle}</h2>
            <p className="mt-3 text-sm leading-6 text-ink-soft">{texas.pricingAndNearby.nearbyIntro}</p>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2">
              {texas.pricingAndNearby.nearbyStates.map((st) => {
                const href = statePageHref(st);
                return (
                  <li key={st} className="border-b border-line py-2 text-sm text-ink">
                    {href ? (
                      <Link href={href} className="font-medium text-brand-strong hover:underline">
                        {st}
                      </Link>
                    ) : (
                      st
                    )}
                  </li>
                );
              })}
            </ul>
            <div className="mt-6">
              <UsMap />
            </div>
          </div>
        </div>
      </Section>

      <Section>
        <h2 className={heading}>{texas.faq.title}</h2>
        <div className="mt-6">
          <TexasFaq />
        </div>
      </Section>

      <Section tint id="upload">
        <div className="grid items-start gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          <div>
            <h2 className={heading}>{texas.finalCta.title}</h2>
            <p className={body}>{texas.finalCta.body}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="#upload">{texas.finalCta.primaryCta}</Button>
              <Button href="#upload" variant="secondary">
                {texas.finalCta.secondaryCta}
              </Button>
            </div>
            <p className="mt-3 text-sm text-ink-soft">{texas.finalCta.note}</p>
          </div>
          <UploadForm />
        </div>
      </Section>
    </>
  );
}
