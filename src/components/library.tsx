import Link from "next/link";

import { Section } from "@/components/section";
import { guides, type GuideSlug } from "@/lib/guides";
import { t, type Locale } from "@/lib/i18n";
import { tools, toolSlugs } from "@/lib/tools";

/**
 * The home page's way into the guides and the free tools. Before 28 Dec 2026
 * a visitor had to reach the footer to learn that either existed.
 *
 * The cards stay English and left-to-right in every language, because the
 * pages behind them are English.
 */

const PICKS: readonly GuideSlug[] = [
  "whatsapp-business-api-pakistan",
  "whatsapp-business-api-pricing-pakistan",
  "whatsapp-message-template-examples",
  "whatsapp-24-hour-customer-service-window",
  "how-to-send-whatsapp-broadcast-pakistan",
  "whatsapp-number-banned",
];

const card =
  "block h-full rounded-2xl border border-line bg-surface/60 p-6 transition hover:border-brand-sky";

export function Library({ locale }: { locale: Locale }) {
  const c = t(locale).library;
  return (
    <Section id="guides" eyebrow={c.eyebrow} title={c.title} lead={c.lead}>
      <h3 className="font-display text-xl font-semibold">{c.toolsLabel}</h3>
      <ul dir="ltr" lang="en" className="mt-5 grid gap-4 font-sans md:grid-cols-3">
        {toolSlugs.map((slug) => (
          <li key={slug}>
            <Link href={`/tools/${slug}`} className={card}>
              <p className="font-display text-lg font-bold text-ink">{tools[slug].label}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{tools[slug].summary}</p>
            </Link>
          </li>
        ))}
      </ul>

      <h3 className="mt-12 font-display text-xl font-semibold">{c.guidesLabel}</h3>
      <ul dir="ltr" lang="en" className="mt-5 grid gap-4 font-sans md:grid-cols-2 lg:grid-cols-3">
        {PICKS.map((slug) => (
          <li key={slug}>
            <Link href={`/${slug}`} className={card}>
              <p className="font-display text-lg font-bold text-ink">{guides[slug].label}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{guides[slug].summary}</p>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-8">
        <Link href="/guides" className="font-medium text-brand-sky hover:underline">
          {c.all}
        </Link>
      </p>
    </Section>
  );
}
