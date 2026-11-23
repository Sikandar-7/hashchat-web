/**
 * When each guide first went live and when it was last revised.
 *
 * One table, read by the guide's own Article schema and by the sitemap,
 * so the two can never disagree. They did: the sitemap still said August
 * for guides revised on 23 Nov 2026, and two guides gave their revision
 * date as `datePublished`, telling search and answer engines the page was
 * three months younger than it is.
 *
 * Bump `updated` whenever a guide's facts change; leave `published` alone.
 */
export const guides = {
  "whatsapp-business-api-pricing-pakistan": { published: "2026-08-18", updated: "2026-11-23" },
  "whatsapp-business-api-vs-business-app": { published: "2026-08-18", updated: "2026-11-23" },
  "whatsapp-green-tick-verification-pakistan": { published: "2026-08-19", updated: "2026-08-19" },
  "how-to-send-whatsapp-broadcast-pakistan": { published: "2026-08-19", updated: "2026-11-23" },
} as const;

export type GuideSlug = keyof typeof guides;

export const guideSlugs = Object.keys(guides) as GuideSlug[];

/** When the landing pages' facts last changed (prices, Meta rates, signup order). */
export const LANDING_UPDATED = "2026-11-23";
