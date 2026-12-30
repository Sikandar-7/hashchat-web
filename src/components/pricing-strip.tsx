import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { pricingPath, t, type Locale } from "@/lib/i18n";

/**
 * Where the plans used to be on the landing page. They moved to /pricing on
 * 30 Dec 2026; the id stays, because links to /#pricing were shared around.
 */
export function PricingStrip({ locale }: { locale: Locale }) {
  const c = t(locale).pricing;
  return (
    <section id="pricing" className="scroll-mt-20 border-t border-line/60 py-14">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-xl font-bold">{c.stripTitle}</h2>
          <p className="mt-2 max-w-2xl leading-relaxed text-ink-muted">{c.stripBody}</p>
        </div>
        <Link
          href={pricingPath(locale)}
          className="inline-flex min-h-11 shrink-0 items-center gap-2 font-medium text-brand-sky hover:underline"
        >
          {c.stripLink}
          <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
        </Link>
      </div>
    </section>
  );
}
