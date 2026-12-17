import Link from "next/link";
import { statePageHref } from "@/lib/internal-links";
import { florida } from "@/content/florida";
import { Button } from "@/components/ui/Button";
import { FramedImage } from "@/components/ui/FramedImage";
import { Section } from "@/components/ui/Section";
import { UsMap } from "@/components/graphics/UsMap";
import { UploadForm } from "@/components/sections/UploadForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { FloridaFaq } from "@/components/sections/florida/FloridaFaq";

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

export function FloridaView() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: florida.faq.items.map((item) => ({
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
              {florida.hero.title}
            </h1>
            <p className={body}>{florida.hero.body}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="#upload">{florida.hero.primaryCta}</Button>
              <Button href="#upload" variant="secondary">
                {florida.hero.secondaryCta}
              </Button>
            </div>
            <p className="mt-3 max-w-[56ch] text-sm text-ink-soft">{florida.hero.note}</p>
            <dl className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {florida.hero.stats.map((stat) => (
                <div key={stat.label} className="border-t border-line pt-3">
                  <dt className="font-heading text-xl font-semibold text-ink">{stat.value}</dt>
                  <dd className="mt-1 text-sm text-ink-soft">{stat.label}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="min-w-0">
            <FramedImage
              section="florida"
              slotId="hero-main"
              brief="Florida commercial construction site with concrete frame near a coastal sky"
              ratio="4 / 3"
              priority
            />
          </div>
        </div>
      </section>

      <Section>
        <h2 className={heading}>{florida.includes.title}</h2>
        <p className={body}>{florida.includes.answer}</p>
      </Section>

      <Section tint>
        <h2 className={heading}>{florida.requirements.title}</h2>
        <p className={body}>{florida.requirements.intro}</p>
        <DataTable
          caption={florida.requirements.title}
          columns={florida.requirements.columns}
          rows={florida.requirements.rows}
        />
      </Section>

      <Section>
        <h2 className={heading}>{florida.locationImpact.title}</h2>
        <p className={body}>{florida.locationImpact.intro}</p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {florida.locationImpact.items.map((item) => (
            <article key={item.title} className="rounded-xl border border-line bg-surface p-5 shadow-[var(--shadow)]">
              <h3 className="font-heading text-base font-semibold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink-soft">{item.body}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section tint>
        <h2 className={heading}>{florida.projectTypes.title}</h2>
        <p className={body}>{florida.projectTypes.intro}</p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {florida.projectTypes.cards.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="group rounded-xl border border-line bg-surface p-6 shadow-[var(--shadow)] transition hover:border-brand"
            >
              <h3 className="font-heading text-lg font-semibold text-ink group-hover:text-brand-strong">
                {card.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-ink-soft">{card.body}</p>
            </Link>
          ))}
        </div>
      </Section>

      <Section>
        <h2 className={heading}>{florida.trades.title}</h2>
        <p className={body}>{florida.trades.intro}</p>
        <div className="mt-10 grid gap-10 md:grid-cols-3">
          {florida.trades.groups.map((group) => (
            <div key={group.label}>
              <h3 className="font-heading text-lg font-semibold text-ink">{group.label}</h3>
              <ul className="mt-4 space-y-2">
                {group.links.map((link) => (
                  <li key={link.href} className="border-b border-line pb-2">
                    <Link href={link.href} className="text-sm font-medium text-ink hover:text-brand-strong hover:underline">
                      {link.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section tint>
        <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <div>
            <h2 className={heading}>{florida.regions.title}</h2>
            <p className={body}>{florida.regions.intro}</p>
            <div className="mt-8 grid gap-5 sm:grid-cols-3">
              {florida.regions.groups.map((group) => (
                <div key={group.region} className="rounded-xl border border-line bg-surface p-5 shadow-[var(--shadow)]">
                  <h3 className="font-heading text-base font-semibold text-ink">{group.region}</h3>
                  <p className="mt-1 text-xs leading-5 text-ink-soft">{group.note}</p>
                  <ul className="mt-3 space-y-1.5 border-t border-line pt-3">
                    {group.cities.map((city) => (
                      <li key={city.name} className="text-sm text-ink">
                        {"href" in city && city.href ? (
                          <Link href={city.href} className="font-semibold text-brand-strong hover:underline">
                            {city.name} →
                          </Link>
                        ) : (
                          city.name
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <FramedImage
            section="florida"
            slotId="cover-plans"
            brief="Marked-up plan sheets prepared for a Florida project takeoff"
            ratio="4 / 3"
            sizes="(min-width: 1024px) 520px, 100vw"
          />
        </div>
      </Section>

      <Section>
        <h2 className={heading}>{florida.workflowAndDeliverables.workflowTitle}</h2>
        <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {florida.workflowAndDeliverables.steps.map((step) => (
            <li key={step.title} className="rounded-xl border border-line bg-surface p-5 shadow-[var(--shadow)]">
              <h3 className="font-heading text-base font-semibold text-ink">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink-soft">{step.body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-14 grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <h2 className={heading}>{florida.workflowAndDeliverables.receiveTitle}</h2>
            <dl className="mt-6 border-t border-line">
              {florida.workflowAndDeliverables.deliverables.map((item) => (
                <div key={item.title} className="border-b border-line py-3">
                  <dt className="font-semibold text-ink">{item.title}</dt>
                  <dd className="mt-1 text-sm text-ink-soft">{item.body}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className={heading}>{florida.workflowAndDeliverables.sendTitle}</h2>
            <ul className="mt-6 list-disc space-y-3 pl-5 text-sm leading-6 text-ink-soft">
              {florida.workflowAndDeliverables.sendItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tint>
        <div className="grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div>
            <h2 className={heading}>{florida.pricingAndNearby.pricingTitle}</h2>
            <p className={body}>{florida.pricingAndNearby.pricingIntro}</p>
            <DataTable
              caption={florida.pricingAndNearby.pricingTitle}
              columns={florida.pricingAndNearby.columns}
              rows={florida.pricingAndNearby.rows}
            />
            <p className="mt-5 text-sm">
              <Link href={florida.pricingAndNearby.pricingHref} className="font-semibold text-brand-strong hover:underline">
                {florida.pricingAndNearby.pricingLinkLabel} →
              </Link>
            </p>
          </div>
          <div className="rounded-xl border border-line bg-surface p-6 shadow-[var(--shadow)]">
            <h2 className="font-heading text-2xl font-semibold text-ink">{florida.pricingAndNearby.nearbyTitle}</h2>
            <p className="mt-3 text-sm leading-6 text-ink-soft">{florida.pricingAndNearby.nearbyIntro}</p>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2">
              {florida.pricingAndNearby.nearbyStates.map((st) => {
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
        <h2 className={heading}>{florida.faq.title}</h2>
        <div className="mt-6">
          <FloridaFaq />
        </div>
      </Section>

      <Section tint id="upload">
        <div className="grid items-start gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          <div>
            <h2 className={heading}>{florida.finalCta.title}</h2>
            <p className={body}>{florida.finalCta.body}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="#upload">{florida.finalCta.primaryCta}</Button>
              <Button href="#upload" variant="secondary">
                {florida.finalCta.secondaryCta}
              </Button>
            </div>
            <p className="mt-3 text-sm text-ink-soft">{florida.finalCta.note}</p>
          </div>
          <UploadForm />
        </div>
      </Section>
    </>
  );
}
