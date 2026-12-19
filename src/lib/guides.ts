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
 * Order is the footer's order. `summary` is the one-line pitch the /guides
 * index shows under each title (a shorter cut of the page's own description).
 */
export const guides = {
  "whatsapp-business-api-pakistan": {
    published: "2026-11-28",
    updated: "2026-11-28",
    label: "WhatsApp Business API in Pakistan",
    summary:
      "What you need to get the API in Pakistan, Meta's 2026 rates in rupees, the free 1,000 replies, and setup in about ten minutes.",
  },
  "whatsapp-business-api-pricing-pakistan": {
    published: "2026-08-18",
    updated: "2026-11-23",
    label: "WhatsApp API pricing in Pakistan",
    summary:
      "Meta's per-message rates, what platforms add on top, and which messages are free.",
  },
  "whatsapp-business-api-vs-business-app": {
    published: "2026-08-18",
    updated: "2026-11-23",
    label: "WhatsApp API vs Business app",
    summary:
      "Where the free WhatsApp Business app stops working, what the API adds, and what switching costs.",
  },
  "whatsapp-shared-inbox-multiple-users": {
    published: "2026-11-23",
    updated: "2026-11-23",
    label: "Several people on one number",
    summary:
      "What the free app's linked devices allow a team, where they stop, and what a shared inbox adds.",
  },
  "whatsapp-coexistence-keep-business-app": {
    published: "2026-11-23",
    updated: "2026-11-23",
    label: "Keep the Business app on the API",
    summary:
      "One number in the WhatsApp Business app and the API at once: what syncs, what switches off, how to connect.",
  },
  "how-to-send-whatsapp-broadcast-pakistan": {
    published: "2026-08-19",
    updated: "2026-11-23",
    label: "How to send a WhatsApp broadcast",
    summary:
      "Why broadcasts reach almost nobody, how template approval works, your daily limit, and what 1,000 messages cost.",
  },
  "whatsapp-business-api-messaging-limits": {
    published: "2026-11-23",
    updated: "2026-11-23",
    label: "WhatsApp messaging limits",
    summary:
      "How many people a business can message each day, why the limit is shared across your portfolio, and how it rises.",
  },
  "whatsapp-number-banned": {
    published: "2026-11-28",
    updated: "2026-11-28",
    label: "WhatsApp number banned?",
    summary:
      "Why WhatsApp bans business numbers, how to appeal on the app and the API, and why no one can unban a number for you.",
  },
  "whatsapp-green-tick-verification-pakistan": {
    published: "2026-08-19",
    updated: "2026-08-19",
    label: "The WhatsApp green tick",
    summary:
      "What the verified badge is, why it cannot be bought or required, and both routes to getting it.",
  },
  "whatsapp-api-media-file-size-limits": {
    published: "2026-12-19",
    updated: "2026-12-19",
    label: "WhatsApp API file size limits",
    summary:
      "Photos up to 5 MB, video and audio 16 MB, documents 100 MB, why videos fail to send or play, and how voice notes work.",
  },
  "whatsapp-business-display-name-rules": {
    published: "2026-12-19",
    updated: "2026-12-19",
    label: "WhatsApp display name rules",
    summary:
      "Meta's rules for the name customers see, the common reasons a name is rejected, and how to change it.",
  },
  "whatsapp-template-rejected": {
    published: "2026-12-19",
    updated: "2026-12-19",
    label: "WhatsApp template rejected?",
    summary:
      "Meta's common reasons for rejecting a message template, with fixes, and how to find the reason and appeal.",
  },
} as const;

export type GuideSlug = keyof typeof guides;

export const guideSlugs = Object.keys(guides) as GuideSlug[];

/** When the landing pages' facts last changed (prices, Meta rates, signup order). */
export const LANDING_UPDATED = "2026-11-23";
