import type { MetadataRoute } from "next";

import { legal, site } from "@/lib/content";
import { guideSlugs, guides, LANDING_UPDATED } from "@/lib/guides";
import { hrefLangs, LOCALES, pricingHrefLangs, pricingPath } from "@/lib/i18n";
import { tools, toolSlugs } from "@/lib/tools";

/**
 * Served at /sitemap.xml.
 *
 * Only real pages. The landing page's section anchors are deliberately
 * absent — they are fragments of one URL, and listing them would tell a
 * crawler there are five pages where there is one.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    // The three language versions of one page. `alternates.languages`
    // tells a crawler they are translations of each other rather than
    // three pages competing for the same query — without it, the usual
    // outcome is two of them being treated as duplicates.
    //
    // English is the root since 2026-09-13 and Roman Urdu is /roman. /en
    // is gone from here on purpose: it is a redirect now, and a sitemap
    // should list only URLs that answer 200.
    {
      url: site.url,
      lastModified: new Date(LANDING_UPDATED),
      changeFrequency: "monthly",
      priority: 1,
      alternates: { languages: hrefLangs },
    },
    {
      url: `${site.url}/roman`,
      lastModified: new Date(LANDING_UPDATED),
      changeFrequency: "monthly",
      priority: 0.9,
      alternates: { languages: hrefLangs },
    },
    {
      url: `${site.url}/ur`,
      lastModified: new Date(LANDING_UPDATED),
      changeFrequency: "monthly",
      priority: 0.9,
      alternates: { languages: hrefLangs },
    },
    // The guides, dated from the same table their Article schema reads
    // (src/lib/guides.ts), so a revision moves both at once.
    ...guideSlugs.map((slug) => ({
      url: `${site.url}/${slug}`,
      lastModified: new Date(guides[slug].updated),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    {
      url: `${site.url}/tools`,
      lastModified: new Date(
        toolSlugs.map((s) => tools[s].updated).sort().at(-1) ?? LANDING_UPDATED,
      ),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...toolSlugs.map((slug) => ({
      url: `${site.url}/tools/${slug}`,
      lastModified: new Date(tools[slug].updated),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    // The plans, one page per language (30 Dec 2026).
    ...LOCALES.map((l) => ({
      url: `${site.url}${pricingPath(l.code)}`,
      lastModified: new Date(LANDING_UPDATED),
      changeFrequency: "monthly" as const,
      priority: 0.6,
      alternates: { languages: pricingHrefLangs },
    })),
    // Every guide on one page, and who we are / how to reach us
    // (added 19 Dec 2026).
    {
      url: `${site.url}/guides`,
      lastModified: new Date(
        guideSlugs.map((s) => guides[s].updated).sort().at(-1) ?? LANDING_UPDATED,
      ),
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${site.url}/about`,
      lastModified: new Date("2026-12-28"),
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${site.url}/contact`,
      lastModified: new Date("2026-12-28"),
      changeFrequency: "yearly",
      priority: 0.5,
    },
    // The Android app's page: it is where the site's Play links land.
    {
      url: `${site.url}/download`,
      lastModified: new Date(LANDING_UPDATED),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    // The legal pages. Listed rather than hidden: /privacy and
    // /data-deletion are the URLs Meta's app settings point at, and a
    // page a reviewer is sent to should be one a crawler can reach.
    // Low priority because nobody searches for them -- being indexed is
    // the point, ranking is not.
    {
      url: `${site.url}/privacy`,
      lastModified: new Date(legal.updated),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${site.url}/terms`,
      lastModified: new Date(legal.updated),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${site.url}/data-deletion`,
      lastModified: new Date(legal.updated),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
