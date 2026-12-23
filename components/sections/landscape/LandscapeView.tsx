import Link from "next/link";
import { landscape } from "@/content/landscape";
import { Button } from "@/components/ui/Button";
import { FramedImage } from "@/components/ui/FramedImage";
import { Section } from "@/components/ui/Section";
import { UsMap } from "@/components/graphics/UsMap";
import { UploadForm } from "@/components/sections/UploadForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { LandscapeFaq } from "@/components/sections/landscape/LandscapeFaq";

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

export function LandscapeView() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: landscape.faq.items.map((item) => ({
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
              {landscape.hero.title}
            </h1>
            <p className={body}>{landscape.hero.body}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="#upload">{landscape.hero.primaryCta}</Button>
              <Button href="#upload" variant="secondary">
                {landscape.hero.secondaryCta}
              </Button>
            </div>
            <p className="mt-3 max-w-[54ch] text-sm text-ink-soft">{landscape.hero.note}</p>
            <dl className="mt-8 grid overflow-hidden rounded-xl border border-line bg-surface sm:grid-cols-2">
              {landscape.hero.stats.map((stat) => (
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
              section="landscape"
              slotId="hero-main"
              alt="Landscape estimating takeoff of planting beds, turf, hardscape pavers, and irrigation zones"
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
        <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <FramedImage
            section="landscape"
            slotId="cover-plans"
            alt="Marked-up landscape planting schedule and hardscape takeoff drawing"
            width={560}
            height={420}
            sizes="(min-width: 1024px) 460px, 100vw"
            className="w-full"
          />
          <div>
            <h2 className={heading}>{landscape.requirements.title}</h2>
            {landscape.requirements.paragraphs.map((p) => (
              <p key={p} className={body}>
                {p}
              </p>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="tint">
        <h2 className={heading}>{landscape.takeoffScope.title}</h2>
        <p className={body}>{landscape.takeoffScope.intro}</p>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {landscape.takeoffScope.categories.map((cat) => (
            <div key={cat.title} className="rounded-xl border border-line bg-surface p-6">
              <h3 className="font-heading text-xl font-semibold text-ink">{cat.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {cat.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-[1.6] text-ink-soft">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="surface">
        <h2 className={heading}>{landscape.costConversion.title}</h2>
        <p className={body}>{landscape.costConversion.intro}</p>
        <DataTable
          caption="Landscape takeoff vs complete cost estimate comparison"
          columns={landscape.costConversion.columns}
          rows={landscape.costConversion.rows}
        />
        <p className="mt-5 max-w-[70ch] text-sm leading-[1.65] text-ink-soft">
          Need quantity-only support across multiple trades? Explore our{" "}
          <Link href="/construction-takeoff-services/" className="font-semibold text-brand underline underline-offset-4 hover:text-ink">
            construction takeoff services
          </Link>
          . When your contract also includes bulk earthwork, underground storm utilities, or exterior concrete, coordinate cleanly with our{" "}
          <Link href="/sitework-estimating-services/" className="font-semibold text-brand underline underline-offset-4 hover:text-ink">
            sitework estimating services
          </Link>
          ,{" "}
          <Link href="/concrete-estimating-services/" className="font-semibold text-brand underline underline-offset-4 hover:text-ink">
            concrete estimating services
          </Link>
          , or{" "}
          <Link href="/masonry-estimating-services/" className="font-semibold text-brand underline underline-offset-4 hover:text-ink">
            masonry estimating services
          </Link>
          .
        </p>
      </Section>

      <Section tone="tint">
        <h2 className={heading}>{landscape.projectsAndAudiences.title}</h2>
        <p className={body}>{landscape.projectsAndAudiences.intro}</p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {landscape.projectsAndAudiences.projects.map((proj) => (
            <div key={proj.title} className="rounded-xl border border-line bg-surface p-6">
              <h3 className="font-heading text-xl font-semibold text-ink">{proj.title}</h3>
              <p className="mt-2 text-sm leading-[1.6] text-ink-soft">{proj.body}</p>
              {"linkHref" in proj && proj.linkHref && (
                <Link
                  href={proj.linkHref}
                  className="mt-3 inline-block text-sm font-semibold text-brand underline underline-offset-4 hover:text-ink"
                >
                  {proj.linkText}
                </Link>
              )}
            </div>
          ))}
        </div>
      </Section>

      <Section tone="surface">
        <div className="grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className={heading}>{landscape.deliverablesAndProcess.title}</h2>
            <p className={body}>{landscape.deliverablesAndProcess.intro}</p>
            <ul className="mt-6 space-y-3">
              {landscape.deliverablesAndProcess.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-[1.6] text-ink-soft">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {landscape.deliverablesAndProcess.steps.map((step) => (
                <div key={step.step} className="rounded-xl border border-line bg-surface-tint p-4">
                  <span className="font-heading text-xs font-semibold tracking-wider text-brand">STEP {step.step}</span>
                  <h3 className="mt-1 font-heading text-base font-semibold text-ink">{step.title}</h3>
                  <p className="mt-1.5 text-xs leading-[1.6] text-ink-soft">{step.body}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-6">
            <FramedImage
              section="landscape"
              slotId="types-main"
              alt="Landscape estimate Excel spreadsheet and color-coded planting takeoff"
              width={520}
              height={380}
              sizes="(min-width: 1024px) 420px, 100vw"
              className="w-full"
            />
            <div className="rounded-xl border border-line bg-surface-tint p-5">
              <h3 className="font-heading text-lg font-semibold text-ink">All 50 US States Covered Remotely</h3>
              <p className="mt-1.5 text-sm leading-[1.6] text-ink-soft">
                Labor and material benchmarks adjust to your project ZIP code using RSMeans data, CostWorks, or your own nursery and crew rates.
              </p>
              <div className="mt-3">
                <UsMap />
              </div>
            </div>
          </div>
        </div>
      </Section>

      <LandscapeFaq />

      <Section tone="tint">
        <div className="rounded-2xl border border-line bg-surface p-8 text-center lg:p-12">
          <h2 className="font-heading text-[28px] font-semibold leading-[1.15] text-ink lg:text-[36px]">
            {landscape.finalCta.title}
          </h2>
          <p className="mx-auto mt-4 max-w-[60ch] text-base leading-[1.6] text-ink-soft">{landscape.finalCta.body}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button href="#upload">{landscape.finalCta.primaryCta}</Button>
            <Button href="/pricing/" variant="secondary">
              {landscape.finalCta.secondaryCta}
            </Button>
          </div>
        </div>
      </Section>

      <UploadForm id="upload" />
    </>
  );
}
