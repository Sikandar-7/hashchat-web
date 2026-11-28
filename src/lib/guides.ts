/**
 * Every guide: when it first went live, when it was last revised, and the
 * short name the footer links it by.
 *
 * One table, read by each guide's Article schema, the sitemap and the
 * footer, so they can never disagree. They did: the sitemap still said
 * August for guides revised on 23 Nov 2026, and two guides gave their
 * revision date as `datePublished`, telling search and answer engines the
 * page was three months younger than it is.
 *
 * Bump `updated` whenever a guide's facts change; leave `published` alone.
 * Order is the footer's order.
 */
export const guides = {
  "whatsapp-business-api-pakistan": {
    published: "2026-11-28",
    updated: "2026-11-28",
    label: "WhatsApp Business API in Pakistan",
  },
  "whatsapp-business-api-pricing-pakistan": {
    published: "2026-08-18",
    updated: "2026-11-23",
    label: "WhatsApp API pricing in Pakistan",
  },
  "whatsapp-business-api-vs-business-app": {
    published: "2026-08-18",
    updated: "2026-11-23",
    label: "WhatsApp API vs Business app",
  },
  "whatsapp-shared-inbox-multiple-users": {
    published: "2026-11-23",
    updated: "2026-11-23",
    label: "Several people on one number",
  },
  "whatsapp-coexistence-keep-business-app": {
    published: "2026-11-23",
    updated: "2026-11-23",
    label: "Keep the Business app on the API",
  },
  "how-to-send-whatsapp-broadcast-pakistan": {
    published: "2026-08-19",
    updated: "2026-11-23",
    label: "How to send a WhatsApp broadcast",
  },
  "whatsapp-business-api-messaging-limits": {
    published: "2026-11-23",
    updated: "2026-11-23",
    label: "WhatsApp messaging limits",
  },
  "whatsapp-number-banned": {
    published: "2026-11-28",
    updated: "2026-11-28",
    label: "WhatsApp number banned?",
  },
  "whatsapp-green-tick-verification-pakistan": {
    published: "2026-08-19",
    updated: "2026-08-19",
    label: "The WhatsApp green tick",
  },
} as const;

export type GuideSlug = keyof typeof guides;

export const guideSlugs = Object.keys(guides) as GuideSlug[];

/** When the landing pages' facts last changed (prices, Meta rates, signup order). */
export const LANDING_UPDATED = "2026-11-23";
