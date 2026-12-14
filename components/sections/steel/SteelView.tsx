import Link from "next/link";
import { steel } from "@/content/steel";
import { Button } from "@/components/ui/Button";
import { FramedImage } from "@/components/ui/FramedImage";
import { Section } from "@/components/ui/Section";
import { UsMap } from "@/components/graphics/UsMap";
import { UploadForm } from "@/components/sections/UploadForm";
import { RelatedLinks } from "@/components/sections/RelatedLinks";
import { JsonLd } from "@/components/seo/JsonLd";
import { SteelFaq } from "@/components/sections/steel/SteelFaq";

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
              <tr key={row[0]} className="border-b border-line last:border-b-0">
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

export function SteelView() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: steel.faq.items.map((item) => ({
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
              {steel.hero.title}
            </h1>
            <p className={body}>{steel.hero.body}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="#upload">{steel.hero.primaryCta}</Button>
              <Button href="#upload" variant="secondary">
                {steel.hero.secondaryCta}
              </Button>
            </div>
            <p className="mt-3 max-w-[54ch] text-sm text-ink-soft">{steel.hero.note}</p>
            <dl className="mt-8 grid overflow-hidden rounded-xl border border-line bg-surface sm:grid-cols-2">
              {steel.hero.stats.map((stat) => (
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
              section="steel"
              slotId="hero-main"
              brief="Structural steel wide-flange frame erection with bolted beam-to-column connections"
              ratio="4 / 3"
              priority
              sizes="(min-width: 1024px) 480px, 100vw"
            />
          </div>
        </div>
      </section>

      <Section tint>
        <div className="grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className={heading}>{steel.overview.title}</h2>
            <p className={body}>{steel.overview.paragraphs[0]}</p>
            <p className={body}>{steel.overview.paragraphs[1]}</p>
            <div className="mt-5 flex flex-wrap gap-6 text-sm">
              {steel.overview.links.map((l) => (
                <Link key={l.href} href={l.href} className="font-semibold text-brand-strong hover:underline">
                  {l.label} →
                </Link>
              ))}
            </div>
          </div>
          <FramedImage
            section="steel"
            slotId="cover-plans"
            brief="Structural framing plan sheets with piece marks and steel schedules for takeoff"
            ratio="4 / 3"
            sizes="(min-width: 1024px) 520px, 100vw"
          />
        </div>
        <DataTable caption={steel.overview.title} columns={steel.overview.columns} rows={steel.overview.rows} />
      </Section>

      <Section>
        <h2 className={heading}>{steel.members.title}</h2>
        <p className={body}>{steel.members.intro}</p>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {steel.members.subsections.map((sub) => (
            <article key={sub.heading} className="rounded-xl border border-line bg-surface p-6 shadow-[var(--shadow)]">
              <h3 className="font-heading text-lg font-semibold text-ink">{sub.heading}</h3>
              <p className="mt-3 text-sm leading-6 text-ink-soft">{sub.body}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section tint>
        <h2 className={heading}>{steel.connections.title}</h2>
        <p className={body}>{steel.connections.intro}</p>
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {steel.connections.cards.map((card) => (
            <article key={card.title} className="rounded-xl border border-line bg-surface p-6 shadow-[var(--shadow)]">
              <h3 className="font-heading text-lg font-semibold text-ink">{card.title}</h3>
              <p className="mt-3 text-sm leading-6 text-ink-soft">{card.body}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <h2 className={heading}>{steel.joistsAndDeck.title}</h2>
        <p className={body}>{steel.joistsAndDeck.intro}</p>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <article className="rounded-xl border border-line bg-surface p-6 shadow-[var(--shadow)]">
            <h3 className="font-heading text-xl font-semibold text-ink">{steel.joistsAndDeck.joistHeading}</h3>
            <p className="mt-3 text-sm leading-6 text-ink-soft">{steel.joistsAndDeck.joistBody}</p>
          </article>
          <article className="rounded-xl border border-line bg-surface p-6 shadow-[var(--shadow)]">
            <h3 className="font-heading text-xl font-semibold text-ink">{steel.joistsAndDeck.deckHeading}</h3>
            <p className="mt-3 text-sm leading-6 text-ink-soft">{steel.joistsAndDeck.deckBody}</p>
            <p className="mt-4 text-sm">
              <Link href={steel.joistsAndDeck.concreteHref} className="font-semibold text-brand-strong hover:underline">
                {steel.joistsAndDeck.concreteLinkLabel} →
              </Link>
            </p>
          </article>
        </div>
      </Section>

      <Section tint>
        <h2 className={heading}>{steel.miscMetals.title}</h2>
        <p className={body}>{steel.miscMetals.intro}</p>
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {steel.miscMetals.items.map((item) => (
            <li key={item} className="rounded-xl border border-line bg-surface px-5 py-4 text-sm font-medium text-ink shadow-[var(--shadow)]">
              {item}
            </li>
          ))}
        </ul>
      </Section>

      <section className="bg-surface px-4 py-2 min-[480px]:px-6">
        <div className="mx-auto flex w-full max-w-[1240px] flex-col items-start gap-4 rounded-xl bg-accent px-6 py-8 md:flex-row md:items-center md:justify-between md:px-8">
          <p className="max-w-[38ch] font-heading text-xl font-semibold leading-snug text-ink lg:text-2xl">
            {steel.miscMetals.prompt}
          </p>
          <Button href="#upload" variant="onYellow">
            {steel.miscMetals.cta}
          </Button>
        </div>
      </section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
          <div>
            <h2 className={heading}>{steel.tonnageMath.title}</h2>
            <p className={body}>{steel.tonnageMath.intro}</p>
            <p className="mt-4 rounded-lg border border-line bg-surface-tint px-4 py-3 font-mono text-sm font-semibold text-ink">
              {steel.tonnageMath.formula}
            </p>
            <DataTable
              caption={steel.tonnageMath.title}
              columns={steel.tonnageMath.columns}
              rows={steel.tonnageMath.rows}
            />
          </div>
          <aside className="rounded-xl border border-line bg-brand-tint p-6 shadow-[var(--shadow)] lg:sticky lg:top-32">
            <h3 className="font-heading text-lg font-semibold text-brand-strong">{steel.tonnageMath.exampleTitle}</h3>
            <p className="mt-3 text-sm leading-6 text-ink">{steel.tonnageMath.exampleBody}</p>
          </aside>
        </div>
      </Section>

      <Section tint>
        <h2 className={heading}>{steel.takeoffVsEstimate.title}</h2>
        <p className={body}>{steel.takeoffVsEstimate.intro}</p>
        <DataTable
          caption={steel.takeoffVsEstimate.title}
          columns={steel.takeoffVsEstimate.columns}
          rows={steel.takeoffVsEstimate.rows}
        />
        <p className="mt-5 text-sm">
          <Link href={steel.takeoffVsEstimate.takeoffHref} className="font-semibold text-brand-strong hover:underline">
            {steel.takeoffVsEstimate.takeoffLinkLabel} →
          </Link>
        </p>
      </Section>

      <Section>
        <h2 className={heading}>{steel.workflowAndProjects.workflowTitle}</h2>
        <ol className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steel.workflowAndProjects.steps.map((s) => (
            <li key={s.step} className="rounded-xl border border-line bg-surface p-5 shadow-[var(--shadow)]">
              <p className="font-heading text-sm font-semibold tabular text-brand-strong">Step {s.step}</p>
              <h3 className="mt-2 font-heading text-lg font-semibold text-ink">{s.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink-soft">{s.body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-14 grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <h2 className={heading}>{steel.workflowAndProjects.projectsTitle}</h2>
            <div className="mt-6 border-t border-line">
              {steel.workflowAndProjects.projectGroups.map((g) => (
                <div key={g.title} className="border-b border-line py-4">
                  <h3 className="font-heading text-lg font-semibold text-ink">{g.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-ink-soft">{g.body}</p>
                  <Link href={g.href} className="mt-2 inline-block text-sm font-semibold text-brand-strong hover:underline">
                    {g.linkLabel} →
                  </Link>
                </div>
              ))}
            </div>
          </div>
          <FramedImage
            section="steel"
            slotId="types-main"
            brief="Multi-story commercial structural steel frame and metal floor decking"
            ratio="16 / 10"
            sizes="(min-width: 1024px) 460px, 100vw"
          />
        </div>
      </Section>

      <Section tint>
        <h2 className={heading}>{steel.csiAndDocs.csiTitle}</h2>
        <p className={body}>{steel.csiAndDocs.csiIntro}</p>
        <DataTable
          caption={steel.csiAndDocs.csiTitle}
          columns={["CSI MasterFormat section", "Included steel components", "Technical references on drawings"]}
          rows={steel.csiAndDocs.csiRows}
        />
        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          <div>
            <h3 className="font-heading text-2xl font-semibold text-ink">{steel.csiAndDocs.inputsTitle}</h3>
            <ul className="mt-4 border-t border-line">
              {steel.csiAndDocs.inputs.map((item, idx) => (
                <li key={item} className="grid grid-cols-[2.5rem_1fr] gap-3 border-b border-line py-3 text-sm text-ink">
                  <span className="tabular font-semibold text-brand-strong">{String(idx + 1).padStart(2, "0")}</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-heading text-2xl font-semibold text-ink">{steel.csiAndDocs.deliverablesTitle}</h3>
            <ul className="mt-4 border-t border-line">
              {steel.csiAndDocs.deliverables.map((item, idx) => (
                <li key={item} className="grid grid-cols-[2.5rem_1fr] gap-3 border-b border-line py-3 text-sm text-ink">
                  <span className="tabular font-semibold text-brand-strong">{String(idx + 1).padStart(2, "0")}</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <h2 className={heading}>{steel.pricingAndCoverage.pricingTitle}</h2>
            <p className={body}>{steel.pricingAndCoverage.pricingIntro}</p>
            <DataTable
              caption={steel.pricingAndCoverage.pricingTitle}
              columns={["Quote factor", "How it affects scope & schedule"]}
              rows={steel.pricingAndCoverage.factors}
            />
            <p className="mt-5 text-sm">
              <Link href={steel.pricingAndCoverage.pricingHref} className="font-semibold text-brand-strong hover:underline">
                {steel.pricingAndCoverage.pricingLinkLabel} →
              </Link>
            </p>
          </div>
          <div className="rounded-xl border border-line bg-surface-tint p-6">
            <h2 className="font-heading text-2xl font-semibold text-ink">{steel.pricingAndCoverage.coverageTitle}</h2>
            <p className="mt-4 text-sm leading-6 text-ink-soft">{steel.pricingAndCoverage.coverageBody}</p>
            <div className="mt-6">
              <UsMap />
            </div>
          </div>
        </div>
      </Section>

      <Section tint>
        <h2 className={heading}>{steel.faq.title}</h2>
        <div className="mt-8">
          <SteelFaq />
        </div>
      </Section>

      <RelatedLinks cluster="commercial" excludePath="/structural-steel-estimating-services/" />

      <Section tint id="upload">
        <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className={heading}>{steel.finalCta.title}</h2>
            <p className={body}>{steel.finalCta.body}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="#upload">{steel.finalCta.primaryCta}</Button>
              <Button href="#upload" variant="secondary">
                {steel.finalCta.secondaryCta}
              </Button>
            </div>
            <p className="mt-3 text-sm text-ink-soft">{steel.finalCta.note}</p>
          </div>
          <UploadForm />
        </div>
      </Section>
    </>
  );
}
