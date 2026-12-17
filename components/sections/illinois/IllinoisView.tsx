import Link from "next/link";
import { statePageHref } from "@/lib/internal-links";
import { illinois } from "@/content/illinois";
import { Button } from "@/components/ui/Button";
import { FramedImage } from "@/components/ui/FramedImage";
import { Section } from "@/components/ui/Section";
import { UsMap } from "@/components/graphics/UsMap";
import { UploadForm } from "@/components/sections/UploadForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { IllinoisFaq } from "@/components/sections/illinois/IllinoisFaq";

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

export function IllinoisView() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: illinois.faq.items.map((item) => ({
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
              {illinois.hero.title}
            </h1>
            <p className={body}>{illinois.hero.body}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="#upload">{illinois.hero.primaryCta}</Button>
              <Button href="#upload" variant="secondary">
                {illinois.hero.secondaryCta}
              </Button>
            </div>
            <p className="mt-3 max-w-[56ch] text-sm text-ink-soft">{illinois.hero.note}</p>
            <dl className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {illinois.hero.stats.map((stat) => (
                <div key={stat.label} className="border-t border-line pt-3">
                  <dt className="font-heading text-xl font-semibold text-ink">{stat.value}</dt>
                  <dd className="mt-1 text-sm text-ink-soft">{stat.label}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="min-w-0">
            <FramedImage
              section="illinois"
              slotId="hero-main"
              brief="Illinois commercial construction site with mid-rise concrete frame"
              ratio="4 / 3"
              priority
            />
          </div>
        </div>
      </section>

      <Section>
        <h2 className={heading}>{illinois.includes.title}</h2>
        <p className={body}>{illinois.includes.answer}</p>
      </Section>

      <Section tint>
        <h2 className={heading}>{illinois.regionalCost.title}</h2>
        <p className={body}>{illinois.regionalCost.intro}</p>
        <DataTable
          caption={illinois.regionalCost.title}
          columns={illinois.regionalCost.columns}
          rows={illinois.regionalCost.rows}
        />
      </Section>

      <Section>
        <h2 className={heading}>{illinois.codesAndWages.title}</h2>
        <p className={body}>{illinois.codesAndWages.intro}</p>
        <DataTable
          caption={illinois.codesAndWages.title}
          columns={illinois.codesAndWages.columns}
          rows={illinois.codesAndWages.rows}
        />
      </Section>

      <Section tint>
        <h2 className={heading}>{illinois.projectTypes.title}</h2>
        <p className={body}>{illinois.projectTypes.intro}</p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {illinois.projectTypes.cards.map((card) => (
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
        <h2 className={heading}>{illinois.trades.title}</h2>
        <p className={body}>{illinois.trades.intro}</p>
        <div className="mt-10 grid gap-10 md:grid-cols-3">
          {illinois.trades.groups.map((group) => (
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
        <div className="grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div>
            <h2 className={heading}>{illinois.regions.title}</h2>
            <p className={body}>{illinois.regions.intro}</p>
            <div className="mt-8 grid gap-5 sm:grid-cols-3">
              {illinois.regions.groups.map((group) => (
                <div key={group.region} className="rounded-xl border border-line bg-surface p-5 shadow-[var(--shadow)]">
                  <h3 className="font-heading text-base font-semibold text-ink">{group.region}</h3>
                  <ul className="mt-3 space-y-1.5 border-t border-line pt-3">
                    {group.cities.map((city) => (
                      <li key={city} className="text-sm text-ink-soft">
                        {city}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <FramedImage
            section="illinois"
            slotId="cover-plans"
            brief="Marked-up plan sheets prepared for an Illinois project takeoff"
            ratio="4 / 3"
            sizes="(min-width: 1024px) 520px, 100vw"
          />
        </div>
      </Section>

      <Section>
        <h2 className={heading}>{illinois.deliverablesAndProcess.processTitle}</h2>
        <ol className="mt-8 grid gap-6 md:grid-cols-3">
          {illinois.deliverablesAndProcess.steps.map((step) => (
            <li key={step.title} className="rounded-xl border border-line bg-surface p-6 shadow-[var(--shadow)]">
              <h3 className="font-heading text-lg font-semibold text-ink">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink-soft">{step.body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-14 grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <h2 className={heading}>{illinois.deliverablesAndProcess.receiveTitle}</h2>
            <dl className="mt-6 border-t border-line">
              {illinois.deliverablesAndProcess.deliverables.map((item) => (
                <div key={item.title} className="border-b border-line py-3">
                  <dt className="font-semibold text-ink">{item.title}</dt>
                  <dd className="mt-1 text-sm text-ink-soft">{item.body}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className={heading}>{illinois.deliverablesAndProcess.sendTitle}</h2>
            <ul className="mt-6 list-disc space-y-3 pl-5 text-sm leading-6 text-ink-soft">
              {illinois.deliverablesAndProcess.sendItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tint>
        <div className="grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div>
            <h2 className={heading}>{illinois.pricingAndNearby.pricingTitle}</h2>
            <p className={body}>{illinois.pricingAndNearby.pricingIntro}</p>
            <DataTable
              caption={illinois.pricingAndNearby.pricingTitle}
              columns={illinois.pricingAndNearby.columns}
              rows={illinois.pricingAndNearby.rows}
            />
            <p className="mt-5 text-sm">
              <Link href={illinois.pricingAndNearby.pricingHref} className="font-semibold text-brand-strong hover:underline">
                {illinois.pricingAndNearby.pricingLinkLabel} →
              </Link>
            </p>
          </div>
          <div className="rounded-xl border border-line bg-surface p-6 shadow-[var(--shadow)]">
            <h2 className="font-heading text-2xl font-semibold text-ink">{illinois.pricingAndNearby.nearbyTitle}</h2>
            <p className="mt-3 text-sm leading-6 text-ink-soft">{illinois.pricingAndNearby.nearbyIntro}</p>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2">
              {illinois.pricingAndNearby.nearbyStates.map((st) => {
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
        <h2 className={heading}>{illinois.faq.title}</h2>
        <div className="mt-6">
          <IllinoisFaq />
        </div>
      </Section>

      <Section tint id="upload">
        <div className="grid items-start gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          <div>
            <h2 className={heading}>{illinois.finalCta.title}</h2>
            <p className={body}>{illinois.finalCta.body}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="#upload">{illinois.finalCta.primaryCta}</Button>
              <Button href="#upload" variant="secondary">
                {illinois.finalCta.secondaryCta}
              </Button>
            </div>
            <p className="mt-3 text-sm text-ink-soft">{illinois.finalCta.note}</p>
          </div>
          <UploadForm />
        </div>
      </Section>
    </>
  );
}
