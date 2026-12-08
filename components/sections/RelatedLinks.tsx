import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { getRelatedLinks } from "@/lib/internal-links";

type ClusterKey = Parameters<typeof getRelatedLinks>[0];

export function RelatedLinks({
  cluster,
  excludePath,
  tint = false,
  title = "Related Estimating Services and Guides",
  intro = "Explore closely related trade takeoffs, estimating packages, and project cost guides.",
}: {
  cluster: ClusterKey;
  excludePath?: string;
  tint?: boolean;
  title?: string;
  intro?: string;
}) {
  const links = getRelatedLinks(cluster, excludePath);
  if (links.length === 0) return null;

  return (
    <Section tint={tint}>
      <h2 className="font-heading text-[28px] font-semibold leading-[1.15] text-ink lg:text-[40px]">{title}</h2>
      <p className="mt-4 max-w-[68ch] text-base leading-[1.6] text-ink-soft lg:text-[17px]">{intro}</p>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {links.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="block h-full rounded-xl border border-line bg-surface p-5 shadow-[var(--shadow)] transition-colors hover:border-brand"
            >
              <p className="font-heading text-lg font-semibold text-ink hover:text-brand-strong">{item.title}</p>
              <p className="mt-2 text-sm leading-6 text-ink-soft">{item.note}</p>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
