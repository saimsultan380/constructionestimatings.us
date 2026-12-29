import Image from "next/image";
import Link from "next/link";
import { blogPosts, garageArticle } from "@/content/blog";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { UploadForm } from "@/components/sections/UploadForm";
import { JsonLd } from "@/components/seo/JsonLd";

const heading = "font-heading text-[28px] font-semibold leading-[1.15] text-ink lg:text-[40px]";
const body = "mt-4 max-w-[68ch] text-base leading-[1.6] text-ink-soft lg:text-[17px]";

export function GaragePostView() {
  const post = blogPosts[0];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: garageArticle.faq.items.map((item) => ({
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
            <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-brand-strong">
              <Link href="/blog/" className="hover:underline">
                Blog
              </Link>
              <span aria-hidden="true">/</span>
              <span>{post.category}</span>
              <span aria-hidden="true">/</span>
              <span className="text-ink-soft">{post.readTime}</span>
            </div>

            <h1 className="mt-3 font-heading text-[34px] font-semibold leading-[1.15] text-ink lg:text-[48px]">
              {post.title}
            </h1>

            {garageArticle.introParagraphs.map((paragraph) => (
              <p key={paragraph} className={body}>
                {paragraph}
              </p>
            ))}

            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="#upload">Get a Free Estimate Quote</Button>
              <Button href="#cost-ranges" variant="secondary">
                View 2026 Cost Table
              </Button>
            </div>

            <dl className="mt-8 grid overflow-hidden rounded-xl border border-line bg-surface sm:grid-cols-2">
              {garageArticle.heroStats.map((stat) => (
                <div
                  key={stat.label}
                  className="border-b border-line px-4 py-4 last:border-b-0 sm:[&:nth-child(odd)]:border-r sm:[&:nth-last-child(-n+2)]:border-b-0"
                >
                  <dt className="font-heading text-2xl font-semibold tabular text-ink">{stat.value}</dt>
                  <dd className="mt-1 text-sm text-ink-soft">{stat.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="blueprint-grid rounded-xl border border-line p-4 lg:p-6">
            <div className="aspect-[16/9] overflow-hidden rounded-lg border border-line bg-surface-tint">
              {post.imageSrc ? (
                <Image
                  src={post.imageSrc}
                  alt={post.imageAlt}
                  width={1280}
                  height={720}
                  priority
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center">
                  <span className="font-heading text-base font-semibold text-ink">Garage Construction Guide</span>
                  <span className="mt-2 text-xs text-ink-soft">{post.imagePlaceholderLabel}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Section id="cost-ranges">
        <h2 className={heading}>{garageArticle.costTable.title}</h2>
        <p className={body}>{garageArticle.costTable.intro}</p>
        <p className="mt-4 text-sm font-semibold text-ink">{garageArticle.costTable.lead}</p>

        <div className="mt-6 max-w-[760px] overflow-hidden rounded-xl border border-line shadow-[var(--shadow)]">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <caption className="sr-only">Indicative 2026 national garage construction cost ranges</caption>
              <thead className="bg-surface-tint">
                <tr>
                  {garageArticle.costTable.columns.map((col) => (
                    <th key={col} scope="col" className="border-b border-line px-5 py-3.5 font-heading text-base font-semibold">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {garageArticle.costTable.rows.map(([type, cost]) => (
                  <tr key={type} className="border-b border-line last:border-b-0">
                    <th scope="row" className="px-5 py-3.5 font-semibold text-ink">
                      {type}
                    </th>
                    <td className="px-5 py-3.5 tabular text-ink-soft">{cost}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <p className="mt-5 max-w-[68ch] text-sm leading-[1.6] text-ink-soft">{garageArticle.costTable.note}</p>
      </Section>

      <Section tint>
        <h2 className={heading}>{garageArticle.perSquareFoot.title}</h2>
        <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            {garageArticle.perSquareFoot.paragraphs.map((p) => (
              <p key={p} className={body}>
                {p}
              </p>
            ))}
          </div>
          <div className="rounded-xl border border-line bg-surface p-6">
            <span className="font-heading text-sm font-semibold uppercase tracking-wider text-brand-strong">
              Quick Square-Foot Benchmark
            </span>
            <p className="mt-3 font-heading text-3xl font-semibold tabular text-ink">$40 to $100 / SF</p>
            <p className="mt-3 text-sm leading-[1.6] text-ink-soft">
              A 400-square-foot garage frames roughly at $16,000 to $40,000 before adjusting for foundation depth, utilities, exterior masonry, or custom doors.
            </p>
          </div>
        </div>
      </Section>

      <Section>
        <h2 className={heading}>{garageArticle.twoCarGarage.title}</h2>
        <p className={body}>{garageArticle.twoCarGarage.intro}</p>
        <p className="mt-4 max-w-[68ch] rounded-xl border border-line bg-brand-tint p-5 text-base font-medium leading-[1.6] text-ink">
          {garageArticle.twoCarGarage.highlight}
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {garageArticle.twoCarGarage.items.map((item) => (
            <div key={item.label} className="rounded-xl border border-line bg-surface-tint p-5">
              <h3 className="font-heading text-lg font-semibold text-ink">{item.label.replace(":", "")}</h3>
              <p className="mt-2 text-sm leading-[1.6] text-ink-soft">{item.body}</p>
              {"href" in item && item.href && (
                <Link
                  href={item.href}
                  className="mt-3 inline-block text-sm font-semibold text-brand underline underline-offset-4 hover:text-ink"
                >
                  Explore {item.linkLabel}
                </Link>
              )}
            </div>
          ))}
        </div>

        <p className="mt-5 max-w-[68ch] text-sm leading-[1.6] text-ink-soft">{garageArticle.twoCarGarage.note}</p>
      </Section>

      <Section tint>
        <h2 className={heading}>{garageArticle.attachedVsDetached.title}</h2>
        <p className={body}>{garageArticle.attachedVsDetached.intro}</p>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {[garageArticle.attachedVsDetached.attached, garageArticle.attachedVsDetached.detached].map((col) => (
            <div key={col.title} className="rounded-xl border border-line bg-surface p-6">
              <h3 className="font-heading text-2xl font-semibold text-ink">{col.title}</h3>
              <p className="mt-3 text-sm leading-[1.6] text-ink-soft">{col.summary}</p>
              <ul className="mt-4 space-y-2">
                {col.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-sm leading-[1.55] text-ink-soft">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 border-t border-line pt-4 text-xs leading-[1.6] text-ink-soft">{col.note}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <h2 className={heading}>{garageArticle.additionPrice.title}</h2>
        <div className="mt-6 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            {garageArticle.additionPrice.paragraphs.map((p) => (
              <p key={p} className={body}>
                {p}
              </p>
            ))}
            <p className="mt-4 max-w-[68ch] text-sm leading-[1.6] text-ink-soft">{garageArticle.additionPrice.note}</p>
          </div>
          <div className="rounded-xl border border-line bg-surface-tint p-6">
            <h3 className="font-heading text-lg font-semibold text-ink">Common Garage Addition Projects</h3>
            <ul className="mt-4 space-y-2.5">
              {garageArticle.additionPrice.projects.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm leading-[1.6] text-ink-soft">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tint>
        <h2 className={heading}>{garageArticle.costFactors.title}</h2>
        <p className={body}>{garageArticle.costFactors.intro}</p>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {garageArticle.costFactors.items.map((factor) => (
            <div key={factor.num} className="rounded-xl border border-line bg-surface p-6">
              <span className="font-heading text-sm font-semibold tracking-wider text-brand-strong">
                FACTOR 0{factor.num}
              </span>
              <h3 className="mt-1.5 font-heading text-lg font-semibold text-ink">{factor.title}</h3>
              <p className="mt-2 text-sm leading-[1.6] text-ink-soft">{factor.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className={heading}>{garageArticle.howToEstimate.title}</h2>
            <p className={body}>{garageArticle.howToEstimate.intro}</p>
            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {garageArticle.howToEstimate.breakdown.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm leading-[1.55] text-ink-soft">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm leading-[1.6] text-ink-soft">
              Need help turning plans into an itemized material list? Review our{" "}
              <Link href="/construction-takeoff-services/" className="font-semibold text-brand underline underline-offset-4 hover:text-ink">
                construction takeoff services
              </Link>{" "}
              or{" "}
              <Link href="/residential-estimating-services/" className="font-semibold text-brand underline underline-offset-4 hover:text-ink">
                residential estimating services
              </Link>
              .
            </p>
          </div>

          <div className="rounded-xl border border-line bg-surface-tint p-6">
            <h2 className="font-heading text-2xl font-semibold text-ink">{garageArticle.howToEstimate.controlTitle}</h2>
            <ul className="mt-4 space-y-2.5">
              {garageArticle.howToEstimate.controlTips.map((tip) => (
                <li key={tip} className="flex items-start gap-2.5 text-sm leading-[1.6] text-ink-soft">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 border-t border-line pt-4 text-xs leading-[1.6] text-ink-soft">
              {garageArticle.howToEstimate.controlNote}
            </p>
          </div>
        </div>
      </Section>

      <Section tint>
        <h2 className={heading}>{garageArticle.faq.title}</h2>
        <dl className="mt-8 divide-y divide-line border-y border-line">
          {garageArticle.faq.items.map((item) => (
            <div key={item.question} className="py-5">
              <dt className="font-heading text-lg font-semibold text-ink">{item.question}</dt>
              <dd className="mt-2 max-w-[70ch] text-sm leading-[1.65] text-ink-soft lg:text-base">{item.answer}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="upload">
        <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className={heading}>{garageArticle.cta.title}</h2>
            {garageArticle.cta.paragraphs.map((p) => (
              <p key={p} className={body}>
                {p}
              </p>
            ))}
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/blog/" variant="secondary">
                Back to All Blog Guides
              </Button>
            </div>
          </div>
          <UploadForm />
        </div>
      </Section>
    </>
  );
}
