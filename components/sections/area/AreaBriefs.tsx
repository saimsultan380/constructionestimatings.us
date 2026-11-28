import Link from "next/link";

type LinkItem = { readonly title: string; readonly href: string; readonly note?: string };
type Phrase = { readonly label: string; readonly note: string };

export function AreaBriefs({
  csiTitle,
  csiIntro,
  trades,
  howTitle,
  howIntro,
  steps,
  kindsTitle,
  kindsIntro,
  kinds,
  whoTitle,
  whoIntro,
  clients,
  localTitle,
  localIntro,
  localServices,
}: {
  csiTitle: string;
  csiIntro: string;
  trades: readonly LinkItem[];
  howTitle: string;
  howIntro: string;
  steps: readonly Phrase[];
  kindsTitle: string;
  kindsIntro: string;
  kinds: readonly string[];
  whoTitle: string;
  whoIntro: string;
  clients: readonly Phrase[];
  localTitle: string;
  localIntro: string;
  localServices: readonly LinkItem[];
}) {
  return (
    <>
      <section className="border-y border-line bg-surface py-14 md:py-[72px]">
        <div className="mx-auto w-full max-w-[1240px] px-4 min-[480px]:px-6">
          <h2 className="font-heading text-[28px] font-semibold leading-[1.15] text-ink lg:text-[40px]">{csiTitle}</h2>
          <p className="mt-4 max-w-[68ch] text-base leading-[1.6] text-ink-soft lg:text-[17px]">{csiIntro}</p>
          <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {trades.map((trade) => (
              <li key={trade.href}>
                <Link
                  href={trade.href}
                  className="flex h-full items-center border border-line bg-surface-tint px-4 py-3 text-sm font-semibold text-ink hover:border-brand hover:text-brand-strong"
                >
                  {trade.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-surface-tint py-14 md:py-[72px]">
        <div className="mx-auto w-full max-w-[1240px] px-4 min-[480px]:px-6">
          <h2 className="font-heading text-[28px] font-semibold leading-[1.15] text-ink lg:text-[40px]">{howTitle}</h2>
          <p className="mt-4 max-w-[68ch] text-base leading-[1.6] text-ink-soft lg:text-[17px]">{howIntro}</p>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <li key={step.label} className="border-t border-line bg-surface px-4 py-4">
                <p className="text-sm font-semibold text-brand-strong">{index + 1}</p>
                <p className="mt-2 font-heading text-base font-semibold text-ink">{step.label}</p>
                <p className="mt-1 text-sm text-ink-soft">{step.note}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-surface py-14 md:py-[72px]">
        <div className="mx-auto grid w-full max-w-[1240px] gap-12 px-4 min-[480px]:px-6 lg:grid-cols-2">
          <div>
            <h2 className="font-heading text-[28px] font-semibold leading-[1.15] text-ink lg:text-[36px]">{kindsTitle}</h2>
            <p className="mt-4 max-w-[68ch] text-base leading-[1.6] text-ink-soft">{kindsIntro}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {kinds.map((kind) => (
                <li key={kind} className="border border-line bg-surface-tint px-3 py-2 text-sm font-semibold text-ink">
                  {kind}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-heading text-[28px] font-semibold leading-[1.15] text-ink lg:text-[36px]">{whoTitle}</h2>
            <p className="mt-4 max-w-[68ch] text-base leading-[1.6] text-ink-soft">{whoIntro}</p>
            <ul className="mt-6 grid grid-cols-2 gap-3">
              {clients.map((client) => (
                <li key={client.label} className="border-t border-line pt-3">
                  <p className="font-heading text-sm font-semibold text-ink">{client.label}</p>
                  <p className="mt-1 text-sm text-ink-soft">{client.note}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-surface-tint py-14 md:py-[72px]">
        <div className="mx-auto w-full max-w-[1240px] px-4 min-[480px]:px-6">
          <h2 className="font-heading text-[28px] font-semibold leading-[1.15] text-ink lg:text-[40px]">{localTitle}</h2>
          <p className="mt-4 max-w-[68ch] text-base leading-[1.6] text-ink-soft lg:text-[17px]">{localIntro}</p>
          <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {localServices.map((service) => (
              <li key={service.href} className="border border-line bg-surface p-4">
                <Link href={service.href} className="font-heading text-base font-semibold text-ink hover:text-brand-strong hover:underline">
                  {service.title}
                </Link>
                {service.note ? <p className="mt-2 text-sm text-ink-soft">{service.note}</p> : null}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
