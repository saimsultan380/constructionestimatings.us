import Link from "next/link";
import { statePageHref } from "@/lib/internal-links";
import { residential } from "@/content/residential";
import { Button } from "@/components/ui/Button";
import { FramedImage } from "@/components/ui/FramedImage";
import { Section } from "@/components/ui/Section";
import { UsMap } from "@/components/graphics/UsMap";
import { UploadForm } from "@/components/sections/UploadForm";
import { RelatedLinks } from "@/components/sections/RelatedLinks";
import { JsonLd } from "@/components/seo/JsonLd";
import { ResidentialFaq } from "@/components/sections/residential/ResidentialFaq";

const heading = "font-heading text-[28px] font-semibold leading-[1.15] text-ink lg:text-[40px]";
const body = "mt-4 max-w-[68ch] text-base leading-[1.6] text-ink-soft lg:text-[17px]";

export function ResidentialView() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: residential.faq.items.map((item) => ({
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
              {residential.hero.title}
            </h1>
            <p className={body}>{residential.hero.body}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="#upload">{residential.hero.primaryCta}</Button>
              <Button href="#upload" variant="secondary">
                {residential.hero.secondaryCta}
              </Button>
            </div>
            <p className="mt-3 max-w-[48ch] text-sm text-ink-soft">{residential.hero.note}</p>
            <dl className="mt-8 grid overflow-hidden rounded-xl border border-line sm:grid-cols-2">
              {residential.hero.stats.map((stat) => (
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
              section="residential"
              slotId="hero-main"
              brief="Finished custom home exterior"
              ratio="4 / 3"
              priority
              sizes="(min-width: 1024px) 480px, 100vw"
            />
          </div>
        </div>
      </section>

      <Section tint>
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className={heading}>{residential.cover.title}</h2>
            {residential.cover.paragraphs.map((paragraph) => (
              <p key={paragraph} className={body}>
                {paragraph}
              </p>
            ))}
          </div>
          <FramedImage
            section="residential"
            slotId="cover-framing"
            brief="Wood stud framing with insulation"
            ratio="4 / 3"
            sizes="(min-width: 1024px) 520px, 100vw"
          />
        </div>
      </Section>

      <RelatedLinks cluster="residential" excludePath="/residential-estimating-services/" />

      <Section tint>
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
          <div>
            <h2 className={heading}>{residential.failures.title}</h2>
            <p className={body}>{residential.failures.intro}</p>
            <ol className="mt-8 border-t border-line">
              {residential.failures.items.map((item, index) => (
                <li key={item.title} className="grid gap-3 border-b border-line py-5 sm:grid-cols-[4.5rem_1fr]">
                  <span className="font-heading text-sm font-semibold tabular text-brand-strong">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-heading text-xl font-semibold">{item.title}</h3>
                    <p className="mt-2 text-ink-soft">{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <aside className="rounded-xl border border-line bg-brand-tint p-6 shadow-[var(--shadow)] lg:sticky lg:top-32">
            <p className="font-heading text-5xl font-semibold tabular text-brand-strong">$882B</p>
            <p className="mt-4 text-base leading-[1.6] text-ink">{residential.failures.market}</p>
          </aside>
        </div>
      </Section>

      <section className="bg-surface px-4 py-2 min-[480px]:px-6">
        <div className="mx-auto flex w-full max-w-[1240px] flex-col items-start gap-4 rounded-xl bg-accent px-6 py-8 md:flex-row md:items-center md:justify-between md:px-8">
          <p className="max-w-[36ch] font-heading text-xl font-semibold leading-snug text-ink lg:text-2xl">
            {residential.failures.prompt}
          </p>
          <Button href="#upload" variant="onYellow">
            {residential.failures.cta}
          </Button>
        </div>
      </section>

      <RelatedLinks cluster="residential" excludePath="/residential-estimating-services/" />

      <Section tint>
        <h2 className={heading}>{residential.services.title}</h2>
        <p className={body}>{residential.services.intro}</p>
        <div className="mt-10 border-t border-line">
          {residential.services.items.map((item, index) => (
            <article key={item.title} className="grid gap-3 border-b border-line py-6 lg:grid-cols-[16rem_1fr] lg:gap-10">
              <h3 className="font-heading text-xl font-semibold">
                <span className="mr-3 tabular text-brand-strong">{String(index + 1).padStart(2, "0")}</span>
                {item.title}
              </h3>
              <p className="max-w-[68ch] text-ink-soft">{item.body}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section tint>
        <h2 className={heading}>{residential.steps.title}</h2>
        <p className={body}>{residential.steps.intro}</p>
        <ol className="mt-10 grid gap-8 lg:grid-cols-3 lg:gap-0">
          {residential.steps.items.map((item, index) => (
            <li
              key={item.title}
              className="lg:border-l lg:border-line lg:pl-6 lg:pr-6 lg:first:border-l-0 lg:first:pl-0"
            >
              <p className="font-heading text-sm font-semibold tabular text-brand-strong">Step {index + 1}</p>
              <h3 className="mt-2 font-heading text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 text-ink-soft">{item.body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 flex flex-col items-start gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-heading text-lg font-semibold">{residential.steps.prompt}</p>
          <Button href="#upload">{residential.steps.cta}</Button>
        </div>
      </Section>

      <RelatedLinks cluster="residential" excludePath="/residential-estimating-services/" />

      <Section tint>
        <h2 className={heading}>{residential.pricingMethod.title}</h2>
        <p className={body}>{residential.pricingMethod.intro}</p>
        <dl className="mt-8 grid border-t border-line lg:grid-cols-2 lg:gap-x-12">
          {residential.pricingMethod.items.map((item) => (
            <div key={item.title} className="border-b border-line py-4">
              <dt className="font-semibold text-ink">{item.title}</dt>
              <dd className="mt-1 text-ink-soft">{item.body}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section tint>
        <h2 className={heading}>{residential.trades.title}</h2>
        <p className={body}>{residential.trades.intro}</p>
        <ul className="mt-8 columns-1 gap-x-12 sm:columns-2 lg:columns-3">
          {residential.trades.items.map((item) => (
            <li key={item} className="break-inside-avoid border-b border-line py-3 text-sm font-medium text-ink">
              {item}
            </li>
          ))}
        </ul>
      </Section>

      <RelatedLinks cluster="residential" excludePath="/residential-estimating-services/" />

      <Section tint>
        <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <h2 className={heading}>{residential.types.title}</h2>
            <p className={body}>{residential.types.intro}</p>
          </div>
          <FramedImage
            section="residential"
            slotId="types-main"
            brief="Kitchen millwork and residential finishes"
            ratio="16 / 10"
            sizes="(min-width: 1024px) 460px, 100vw"
          />
        </div>
        <dl className="mt-10 border-t border-line">
          {residential.types.groups.map((group) => (
            <div key={group.title} className="grid gap-2 border-b border-line py-4 lg:grid-cols-[16rem_1fr]">
              <dt className="font-heading text-lg font-semibold">{group.title}</dt>
              <dd className="text-ink-soft">{group.body}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-8 overflow-hidden rounded-xl border border-line shadow-[var(--shadow)]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left text-sm">
              <caption className="sr-only">{residential.types.tableCaption}</caption>
              <thead className="bg-surface-tint">
                <tr>
                  {residential.types.columns.map((column) => (
                    <th key={column} scope="col" className="border-b border-line px-4 py-3 font-heading text-base font-semibold">
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {residential.types.rows.map((row) => (
                  <tr key={row[0]} className="border-b border-line last:border-b-0">
                    <th scope="row" className="px-4 py-3 align-top font-semibold text-ink">
                      {row[0]}
                    </th>
                    <td className="px-4 py-3 align-top text-ink-soft">{row[1]}</td>
                    <td className="px-4 py-3 align-top text-ink-soft">{row[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Section>

      <Section tint>
        <h2 className={heading}>{residential.software.title}</h2>
        <p className={body}>{residential.software.intro}</p>
        <dl className="mt-8 border-t border-line">
          {residential.software.rows.map((row) => (
            <div key={row.label} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[16rem_1fr] sm:gap-6">
              <dt className="font-semibold text-ink">{row.label}</dt>
              <dd className="text-ink-soft">{row.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 max-w-[68ch] text-ink">{residential.software.note}</p>
      </Section>

      <RelatedLinks cluster="residential" excludePath="/residential-estimating-services/" />

      <Section tint>
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <div>
            <h2 className={heading}>{residential.start.title}</h2>
            <p className={body}>{residential.start.intro}</p>
            <ul className="mt-6 border-t border-line">
              {residential.start.items.map((item, index) => (
                <li key={item} className="grid grid-cols-[2.5rem_1fr] gap-3 border-b border-line py-3">
                  <span className="tabular text-sm font-semibold text-brand-strong">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={heading}>{residential.includes.title}</h2>
            <p className={body}>{residential.includes.intro}</p>
            <dl className="mt-6 border-t border-line">
              {residential.includes.items.map((item) => (
                <div key={item.title} className="border-b border-line py-3">
                  <dt className="font-semibold">{item.title}</dt>
                  <dd className="text-ink-soft">{item.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Section>

      <Section tint>
        <h2 className={heading}>{residential.factors.title}</h2>
        <p className={body}>{residential.factors.intro}</p>
        <ul className="mt-8 grid gap-x-8 sm:grid-cols-2">
          {residential.factors.items.map((item) => (
            <li key={item} className="border-b border-line py-3 font-medium">
              {item}
            </li>
          ))}
        </ul>
      </Section>

      <RelatedLinks cluster="residential" excludePath="/residential-estimating-services/" />

      <Section tint>
        <h2 className={heading}>{residential.audiences.title}</h2>
        <p className={body}>{residential.audiences.intro}</p>
        <ul className="mt-8 flex flex-col border-t border-line sm:flex-row sm:flex-wrap sm:border-t-0">
          {residential.audiences.items.map((item) => (
            <li
              key={item}
              className="border-b border-line py-3 font-semibold sm:border-b-0 sm:border-r sm:px-4 sm:py-1 sm:first:pl-0 sm:last:border-r-0"
            >
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-12 border-t border-line pt-12">
          <h2 className={heading}>{residential.why.title}</h2>
          <p className={body}>{residential.why.intro}</p>
          <ul className="mt-8 grid overflow-hidden rounded-xl border border-line sm:grid-cols-2">
            {residential.why.items.map((item) => (
              <li
                key={item}
                className="border-b border-line px-4 py-4 font-semibold last:border-b-0 sm:[&:nth-child(odd)]:border-r sm:[&:nth-last-child(-n+2)]:border-b-0"
              >
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-[68ch] text-ink-soft">{residential.why.close}</p>
        </div>
      </Section>

      <Section tint>
        <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className={heading}>{residential.pricing.title}</h2>
            <p className={body}>{residential.pricing.intro}</p>
          </div>
          <dl className="border-t border-line">
            {residential.pricing.items.map((item) => (
              <div key={item.title} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[14rem_1fr]">
                <dt className="font-semibold">{item.title}</dt>
                <dd className="text-ink-soft">{item.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <RelatedLinks cluster="residential" excludePath="/residential-estimating-services/" />

      <Section tint>
        <div className="grid items-center gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <h2 className={heading}>{residential.coverage.title}</h2>
            <p className={body}>{residential.coverage.body}</p>
            <p className={body}>{residential.coverage.note}</p>
          </div>
          <UsMap />
        </div>
        <div className="mt-8 border-t border-line pt-6">
          <h3 className="font-heading text-lg font-semibold">{residential.coverage.areasLabel}</h3>
          <ul className="mt-4 grid gap-x-8 sm:grid-cols-2">
            {residential.coverage.areas.map((area) => {
              const href = statePageHref(area);
              return (
                <li key={area} className="border-b border-line py-3 text-sm text-ink">
                  {href ? (
                    <Link href={href} className="font-medium text-brand-strong hover:underline">
                      {area}
                    </Link>
                  ) : (
                    area
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </Section>

      <Section tint>
        <h2 className={heading}>{residential.faq.title}</h2>
        <div className="mt-8">
          <ResidentialFaq />
        </div>
      </Section>

      <RelatedLinks cluster="residential" excludePath="/residential-estimating-services/" />

      <RelatedLinks cluster="residential" excludePath="/residential-estimating-services/" />

      <Section tint>
        <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className={heading}>{residential.finalCta.title}</h2>
            <p className={body}>{residential.finalCta.body}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="#upload">{residential.finalCta.primaryCta}</Button>
              <Button href="#upload" variant="secondary">
                {residential.finalCta.secondaryCta}
              </Button>
            </div>
            <p className="mt-3 text-sm text-ink-soft">{residential.finalCta.note}</p>
          </div>
          <UploadForm />
        </div>
      </Section>
    </>
  );
}
