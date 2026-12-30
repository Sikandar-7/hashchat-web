import type { Metadata } from "next";

import { Pricing } from "@/components/pricing";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { PricingStructuredData } from "@/components/structured-data";
import { site } from "@/lib/content";
import { localeMeta, pricingHrefLangs, pricingPath, t, type Locale } from "@/lib/i18n";

/**
 * The plans, on a page of their own in each language: /pricing,
 * /roman/pricing and /ur/pricing. Until 30 Dec 2026 they were a section of
 * the landing page. No Google ad code here: the page is about our own plans,
 * so it stays outside app/(content).
 */
export function PricingPage({ locale }: { locale: Locale }) {
  const meta = localeMeta(locale);
  return (
    <div lang={meta.htmlLang} dir={meta.dir} className={meta.dir === "rtl" ? "font-urdu" : undefined}>
      <PricingStructuredData locale={locale} />
      <SiteNav locale={locale} onPricing />
      <main>
        <Pricing locale={locale} />
      </main>
      <SiteFooter locale={locale} />
    </div>
  );
}

export function pricingMeta(locale: Locale): Metadata {
  const { pageTitle: title, pageDescription: description } = t(locale).pricing;
  const url = `${site.url}${pricingPath(locale)}`;
  const images = [{ url: "/og.png", width: 1200, height: 630 }];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url, languages: pricingHrefLangs },
    openGraph: {
      type: "website",
      url,
      siteName: site.name,
      locale: localeMeta(locale).ogLocale,
      title,
      description,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
  };
}
