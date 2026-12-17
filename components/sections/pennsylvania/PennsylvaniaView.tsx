import Link from "next/link";
import { statePageHref } from "@/lib/internal-links";
import { pennsylvania } from "@/content/pennsylvania";
import { Button } from "@/components/ui/Button";
import { FramedImage } from "@/components/ui/FramedImage";
import { Section } from "@/components/ui/Section";
import { UsMap } from "@/components/graphics/UsMap";
import { UploadForm } from "@/components/sections/UploadForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { PennsylvaniaFaq } from "@/components/sections/pennsylvania/PennsylvaniaFaq";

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

export function PennsylvaniaView() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: pennsylvania.faq.items.map((item) => ({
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
              {pennsylvania.hero.title}
            </h1>
            <p className={body}>{pennsylvania.hero.body}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="#upload">{pennsylvania.hero.primaryCta}</Button>
              <Button href="#upload" variant="secondary">
                {pennsylvania.hero.secondaryCta}
              </Button>
            </div>
            <p className="mt-3 max-w-[56ch] text-sm text-ink-soft">{pennsylvania.hero.note}</p>
            <dl className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {pennsylvania.hero.stats.map((stat) => (
                <div key={stat.label} className="border-t border-line pt-3">
                  <dt className="font-heading text-xl font-semibold text-ink">{stat.value}</dt>
                  <dd className="mt-1 text-sm text-ink-soft">{stat.label}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="min-w-0">
            <FramedImage
              section="pennsylvania"
              slotId="hero-main"
              brief="Pennsylvania commercial warehouse and distribution center construction site"
              ratio="4 / 3"
              priority
            />
          </div>
        </div>
      </section>

      <Section>
        <h2 className={heading}>{pennsylvania.quickAnswer.title}</h2>
        <p className={body}>{pennsylvania.quickAnswer.body}</p>
      </Section>

      <Section tint>
        <h2 className={heading}>{pennsylvania.uccAndRules.title}</h2>
        <p className={body}>{pennsylvania.uccAndRules.intro}</p>
        <DataTable
          caption={pennsylvania.uccAndRules.title}
          columns={pennsylvania.uccAndRules.columns}
          rows={pennsylvania.uccAndRules.rows}
        />
      </Section>

      <Section>
        <h2 className={heading}>{pennsylvania.prevailingWage.title}</h2>
        <p className={body}>{pennsylvania.prevailingWage.intro}</p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {pennsylvania.prevailingWage.items.map((item) => (
            <article key={item.title} className="rounded-xl border border-line bg-surface p-6 shadow-[var(--shadow)]">
              <h3 className="font-heading text-lg font-semibold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink-soft">{item.body}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section tint>
        <h2 className={heading}>{pennsylvania.localPricing.title}</h2>
        <p className={body}>{pennsylvania.localPricing.intro}</p>
        <DataTable
          caption={pennsylvania.localPricing.title}
          columns={pennsylvania.localPricing.columns}
          rows={pennsylvania.localPricing.rows}
        />
      </Section>

      <Section>
        <h2 className={heading}>{pennsylvania.services.title}</h2>
        <p className={body}>{pennsylvania.services.intro}</p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {pennsylvania.services.cards.map((card) => (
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

      <Section tint>
        <h2 className={heading}>{pennsylvania.trades.title}</h2>
        <p className={body}>{pennsylvania.trades.intro}</p>
        <div className="mt-10 grid gap-10 md:grid-cols-3">
          {pennsylvania.trades.groups.map((group) => (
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

      <Section>
        <div className="grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div>
            <h2 className={heading}>{pennsylvania.regions.title}</h2>
            <p className={body}>{pennsylvania.regions.intro}</p>
            <div className="mt-8 grid gap-5 sm:grid-cols-3">
              {pennsylvania.regions.groups.map((group) => (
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
            section="pennsylvania"
            slotId="cover-plans"
            brief="Marked-up plan sheets prepared for a Pennsylvania project takeoff"
            ratio="4 / 3"
            sizes="(min-width: 1024px) 520px, 100vw"
          />
        </div>
      </Section>

      <Section tint>
        <h2 className={heading}>{pennsylvania.processAndInputs.processTitle}</h2>
        <ol className="mt-8 grid gap-6 md:grid-cols-3">
          {pennsylvania.processAndInputs.steps.map((step) => (
            <li key={step.title} className="rounded-xl border border-line bg-surface p-6 shadow-[var(--shadow)]">
              <h3 className="font-heading text-lg font-semibold text-ink">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink-soft">{step.body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-14 grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div>
            <h2 className={heading}>{pennsylvania.processAndInputs.sendTitle}</h2>
            <ul className="mt-6 list-disc space-y-3 pl-5 text-sm leading-6 text-ink-soft">
              {pennsylvania.processAndInputs.sendItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <h2 className="mt-10 font-heading text-2xl font-semibold text-ink">{pennsylvania.processAndInputs.pricingTitle}</h2>
            <p className="mt-3 text-sm leading-6 text-ink-soft">{pennsylvania.processAndInputs.pricingIntro}</p>
            <p className="mt-4 text-sm">
              <Link href={pennsylvania.processAndInputs.pricingHref} className="font-semibold text-brand-strong hover:underline">
                {pennsylvania.processAndInputs.pricingLinkLabel} →
              </Link>
            </p>
          </div>
          <div className="rounded-xl border border-line bg-surface p-6 shadow-[var(--shadow)]">
            <h2 className="font-heading text-2xl font-semibold text-ink">{pennsylvania.processAndInputs.nearbyTitle}</h2>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2">
              {pennsylvania.processAndInputs.nearbyStates.map((st) => {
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
        <h2 className={heading}>{pennsylvania.faq.title}</h2>
        <div className="mt-6">
          <PennsylvaniaFaq />
        </div>
      </Section>

      <Section tint id="upload">
        <div className="grid items-start gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          <div>
            <h2 className={heading}>{pennsylvania.finalCta.title}</h2>
            <p className={body}>{pennsylvania.finalCta.body}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="#upload">{pennsylvania.finalCta.primaryCta}</Button>
              <Button href="#upload" variant="secondary">
                {pennsylvania.finalCta.secondaryCta}
              </Button>
            </div>
            <p className="mt-3 text-sm text-ink-soft">{pennsylvania.finalCta.note}</p>
          </div>
          <UploadForm />
        </div>
      </Section>
    </>
  );
}
