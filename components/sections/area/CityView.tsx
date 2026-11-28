import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { UploadForm } from "@/components/sections/UploadForm";
import { JsonLd } from "@/components/seo/JsonLd";
import type { CityPage } from "@/content/cities";

const heading = "font-heading text-[28px] font-semibold leading-[1.15] text-ink lg:text-[40px]";
const body = "mt-4 max-w-[68ch] text-base leading-[1.6] text-ink-soft lg:text-[17px]";

export function CityView({ page }: { page: CityPage }) {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <>
      <JsonLd data={faqSchema} />
      <section className="border-b border-line bg-brand-tint py-14 md:py-[72px] lg:py-24">
        <div className="mx-auto w-full max-w-[1240px] px-4 min-[480px]:px-6">
          <p className="text-sm font-semibold text-brand-strong">
            <Link href={page.parentHref} className="hover:underline">
              {page.parentLabel}
            </Link>
          </p>
          <h1 className="mt-3 max-w-[18ch] font-heading text-[36px] font-semibold leading-[1.15] text-ink lg:text-[52px]">
            {page.heroTitle}
          </h1>
          <p className={body}>{page.heroBody}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href="#upload">{page.upload}</Button>
            <Button href="#upload" variant="secondary">
              Get a Free Quote
            </Button>
          </div>
          <p className="mt-3 max-w-[52ch] text-sm text-ink-soft">{page.note}</p>
        </div>
      </section>

      <Section>
        <h2 className={heading}>{page.answerTitle}</h2>
        <p className={body}>{page.answer}</p>
      </Section>

      <Section tint>
        <h2 className={heading}>{page.factsTitle}</h2>
        <p className={body}>We use these local conditions only when your drawings or the bid documents show them.</p>
        <div className="mt-8 overflow-hidden rounded-xl border border-line shadow-[var(--shadow)]">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-surface">
              <tr>
                <th className="border-b border-line px-4 py-3 font-heading text-base">Factor</th>
                <th className="border-b border-line px-4 py-3 font-heading text-base">What applies here</th>
              </tr>
            </thead>
            <tbody>
              {page.facts.map((fact) => (
                <tr key={fact.label} className="border-b border-line last:border-b-0">
                  <th className="px-4 py-3 align-top font-semibold text-ink">{fact.label}</th>
                  <td className="px-4 py-3 text-ink-soft">{fact.body}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section>
        <h2 className={heading}>How We Estimate</h2>
        <p className={body}>We measure the set, then we price the {page.city} ZIP code.</p>
        <ol className="mt-8 grid gap-4 sm:grid-cols-4">
          {[
            ["Read the set", "Plans, specs, addenda"],
            ["Measure", "Counts, lengths, areas"],
            ["Price the ZIP", "Labor and material"],
            ["Second check", "Excel and PDF"],
          ].map(([label, note], index) => (
            <li key={label} className="border-t border-line pt-3">
              <p className="text-sm font-semibold text-brand-strong">{index + 1}</p>
              <p className="mt-1 font-heading font-semibold">{label}</p>
              <p className="text-sm text-ink-soft">{note}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tint>
        <h2 className={heading}>Services {page.city} Bids Ask For</h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {page.services.map((service) => (
            <li key={service.href} className="border border-line bg-surface p-4">
              <Link href={service.href} className="font-heading font-semibold text-ink hover:text-brand-strong hover:underline">
                {service.title}
              </Link>
              <p className="mt-2 text-sm text-ink-soft">{service.note}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <h2 className={heading}>Who Hires Us in {page.city}</h2>
        <p className={body}>We serve contractor types. We do not name clients or claim a {page.city} office.</p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {["General contractors", "Trade contractors", "Builders", "Developers", "Estimators for hire"].map((item) => (
            <li key={item} className="border border-line bg-surface-tint px-3 py-2 text-sm font-semibold">
              {item}
            </li>
          ))}
        </ul>
        <h2 className={`${heading} mt-12`}>Nearby Cities</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-3">
          {page.siblings.map((sibling) => (
            <li key={sibling.href}>
              <Link href={sibling.href} className="font-semibold text-ink hover:text-brand-strong hover:underline">
                {sibling.title}
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section tint>
        <h2 className={heading}>{page.city} Estimating FAQs</h2>
        <dl className="mt-8 divide-y divide-line border-y border-line">
          {page.faq.map((item) => (
            <div key={item.question} className="py-4">
              <dt className="font-heading text-lg font-semibold">{item.question}</dt>
              <dd className="mt-2 max-w-[68ch] text-ink-soft">{item.answer}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="upload">
        <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className={heading}>{page.ctaTitle}</h2>
            <p className={body}>{page.ctaBody}</p>
          </div>
          <UploadForm />
        </div>
      </Section>
    </>
  );
}
