import type { ToolSlug } from "./tools";

/**
 * Every guide: when it first went live, when it was last revised, the short
 * name the footer links it by, and the official pages its facts come from.
 *
 * One table, read by each guide's Article schema and byline, /guides, the
 * home page, the sitemap and the footer, so they can never disagree. They
 * did: the sitemap still said August for guides revised on 23 Nov 2026, and
 * two guides gave their revision date as `datePublished`, telling search and
 * answer engines the page was three months younger than it is.
 *
 * Bump `updated` whenever a guide's facts change; leave `published` alone.
 * Order is the footer's order. `summary` is the one-line pitch the /guides
 * index shows under each title (a shorter cut of the page's own description).
 * `minutes` is the reading time at about 220 words a minute. `sources` are
 * the pages a reader can check us against; re-read them before bumping
 * `updated`. `tool` is the free tool the guide hands the reader to.
 */
export type GuideTopic = "start" | "cost" | "send" | "rules";

/** /guides groups the list by these, in this order. */
export const guideTopics: Record<GuideTopic, { title: string; lead: string }> = {
  start: {
    title: "Getting started",
    lead: "App or API, what you need, and how a team works one number.",
  },
  cost: {
    title: "What it costs",
    lead: "Meta's own charges, in rupees, and how to keep them low.",
  },
  send: {
    title: "Sending messages",
    lead: "Templates, broadcasts and permission, so messages arrive.",
  },
  rules: {
    title: "Limits, rules and problems",
    lead: "What Meta allows, what gets refused, and what to do about it.",
  },
};

export type GuideSource = { name: string; url: string };

type Guide = {
  published: string;
  updated: string;
  label: string;
  summary: string;
  topic: GuideTopic;
  minutes: number;
  sources: readonly GuideSource[];
  tool?: ToolSlug;
};

const META = "https://developers.facebook.com/documentation/business-messaging/whatsapp";
const HELP = "https://faq.whatsapp.com";

const source = {
  pricing: { name: "Meta: Pricing on the WhatsApp Business Platform", url: `${META}/pricing` },
  limits: { name: "Meta: Messaging limits", url: `${META}/messaging-limits` },
  numbers: {
    name: "Meta: Business phone numbers",
    url: `${META}/business-phone-numbers/phone-numbers`,
  },
  coexistence: {
    name: "Meta: Onboarding WhatsApp Business app users",
    url: `${META}/embedded-signup/onboarding-business-app-users`,
  },
  templates: { name: "Meta: Template fundamentals", url: `${META}/templates/overview` },
  components: { name: "Meta: Template components", url: `${META}/templates/components` },
  review: { name: "Meta: Template review", url: `${META}/templates/template-review` },
  categories: {
    name: "Meta: Template categorization",
    url: `${META}/templates/template-categorization`,
  },
  quality: { name: "Meta: Template quality", url: `${META}/templates/template-quality` },
  pausing: { name: "Meta: Template pausing", url: `${META}/templates/template-pausing` },
  languages: {
    name: "Meta: Supported languages",
    url: `${META}/templates/supported-languages`,
  },
  service: { name: "Meta: Service messages", url: `${META}/messages/send-messages` },
  optIn: { name: "Meta: Get opt-in for WhatsApp", url: `${META}/getting-opt-in` },
  errors: { name: "Meta: Error codes", url: `${META}/support/error-codes` },
  enforcement: { name: "Meta: Policy enforcement", url: `${META}/policy-enforcement` },
  media: { name: "Meta: Media", url: `${META}/business-phone-numbers/media` },
  audio: { name: "Meta: Audio messages", url: `${META}/messages/audio-messages` },
  names: { name: "Meta: Display names", url: `${META}/display-names` },
  nameRules: {
    name: "Meta: Display name guidelines",
    url: "https://www.facebook.com/business/help/757569725593362",
  },
  official: {
    name: "Meta: Official Business Accounts",
    url: `${META}/official-business-accounts`,
  },
  verified: { name: "WhatsApp: About verified business accounts", url: `${HELP}/794517045178057` },
  linked: {
    name: "WhatsApp: About linked devices on WhatsApp Business",
    url: `${HELP}/647349420360876`,
  },
  multiAgent: { name: "WhatsApp: About multi-agent", url: `${HELP}/395911122612120` },
  bansBusiness: {
    name: "WhatsApp: About account bans, WhatsApp Business app",
    url: `${HELP}/723378546580115`,
  },
  bans: { name: "WhatsApp: About account bans", url: `${HELP}/465883178708358` },
  policy: {
    name: "WhatsApp Business Messaging Policy",
    url: "https://business.whatsapp.com/policy",
  },
} satisfies Record<string, GuideSource>;

const table = {
  "whatsapp-business-api-pakistan": {
    published: "2026-11-28",
    updated: "2026-12-28",
    label: "WhatsApp Business API in Pakistan",
    summary:
      "What you need to get the API in Pakistan, Meta's 2026 rates in rupees, the free 1,000 replies, and setup in about ten minutes.",
    topic: "start",
    minutes: 6,
    sources: [source.pricing, source.numbers, source.limits],
    tool: "whatsapp-cost-calculator",
  },
  "whatsapp-business-api-pricing-pakistan": {
    published: "2026-08-18",
    updated: "2026-12-28",
    label: "WhatsApp API pricing in Pakistan",
    summary:
      "Meta's per-message rates, what platforms add on top, and which messages are free.",
    topic: "cost",
    minutes: 6,
    sources: [source.pricing, source.categories],
    tool: "whatsapp-cost-calculator",
  },
  "whatsapp-24-hour-customer-service-window": {
    published: "2026-12-28",
    updated: "2026-12-28",
    label: "The 24-hour window, explained",
    summary:
      "When you can reply freely, when only a template will go through, which replies are free, and how ads open a longer window.",
    topic: "cost",
    minutes: 6,
    sources: [source.service, source.pricing, source.errors],
    tool: "whatsapp-cost-calculator",
  },
  "whatsapp-business-api-vs-business-app": {
    published: "2026-08-18",
    updated: "2026-12-28",
    label: "WhatsApp API vs Business app",
    summary:
      "Where the free WhatsApp Business app stops working, what the API adds, and what switching costs.",
    topic: "start",
    minutes: 8,
    sources: [source.linked, source.coexistence, source.pricing],
    tool: "whatsapp-link-generator",
  },
  "whatsapp-shared-inbox-multiple-users": {
    published: "2026-11-23",
    updated: "2026-12-28",
    label: "Several people on one number",
    summary:
      "What the free app's linked devices allow a team, where they stop, and what a shared inbox adds.",
    topic: "start",
    minutes: 6,
    sources: [source.linked, source.multiAgent, source.coexistence],
    tool: "whatsapp-link-generator",
  },
  "whatsapp-coexistence-keep-business-app": {
    published: "2026-11-23",
    updated: "2026-12-28",
    label: "Keep the Business app on the API",
    summary:
      "One number in the WhatsApp Business app and the API at once: what syncs, what switches off, how to connect.",
    topic: "start",
    minutes: 5,
    sources: [source.coexistence, source.pricing],
  },
  "how-to-send-whatsapp-broadcast-pakistan": {
    published: "2026-08-19",
    updated: "2026-12-28",
    label: "How to send a WhatsApp broadcast",
    summary:
      "Why broadcasts reach almost nobody, how template approval works, your daily limit, and what 1,000 messages cost.",
    topic: "send",
    minutes: 8,
    sources: [source.templates, source.categories, source.limits, source.pricing],
    tool: "whatsapp-cost-calculator",
  },
  "whatsapp-message-template-examples": {
    published: "2026-12-28",
    updated: "2026-12-28",
    label: "WhatsApp template examples",
    summary:
      "Ten ready message templates for Pakistani shops and services, in English and Urdu, with the category and cost of each.",
    topic: "send",
    minutes: 8,
    sources: [source.templates, source.components, source.categories, source.languages],
    tool: "whatsapp-template-checker",
  },
  "whatsapp-template-categories": {
    published: "2026-12-28",
    updated: "2026-12-28",
    label: "Marketing, utility or authentication?",
    summary:
      "How Meta sorts templates, the wording that turns a cheap message into an expensive one, and what happens when it disagrees.",
    topic: "send",
    minutes: 7,
    sources: [source.categories, source.pricing],
    tool: "whatsapp-template-checker",
  },
  "whatsapp-template-rejected": {
    published: "2026-12-19",
    updated: "2026-12-28",
    label: "WhatsApp template rejected?",
    summary:
      "Meta's common reasons for rejecting a message template, with fixes, and how to find the reason and appeal.",
    topic: "send",
    minutes: 6,
    sources: [source.review, source.components, source.pausing],
    tool: "whatsapp-template-checker",
  },
  "whatsapp-opt-in-rules": {
    published: "2026-12-28",
    updated: "2026-12-28",
    label: "Permission to message customers",
    summary:
      "What Meta means by opt-in, wording you can copy for a checkout, a counter or a call, and what does not count as permission.",
    topic: "send",
    minutes: 6,
    sources: [source.optIn, source.policy, source.service],
  },
  "whatsapp-business-api-messaging-limits": {
    published: "2026-11-23",
    updated: "2026-12-28",
    label: "WhatsApp messaging limits",
    summary:
      "How many people a business can message each day, why the limit is shared across your portfolio, and how it rises.",
    topic: "rules",
    minutes: 6,
    sources: [source.limits, source.quality, source.errors],
  },
  "whatsapp-number-banned": {
    published: "2026-11-28",
    updated: "2026-12-28",
    label: "WhatsApp number banned?",
    summary:
      "Why WhatsApp bans business numbers, how to appeal on the app and the API, and why no one can unban a number for you.",
    topic: "rules",
    minutes: 5,
    sources: [source.bansBusiness, source.bans, source.enforcement, source.policy],
  },
  "whatsapp-green-tick-verification-pakistan": {
    published: "2026-08-19",
    updated: "2026-12-28",
    label: "The WhatsApp green tick",
    summary:
      "What the verified badge is, Meta's four conditions for applying, why the paid subscription does not guarantee it, and who can't get it.",
    topic: "rules",
    minutes: 6,
    sources: [source.official, source.verified, source.names],
  },
  "whatsapp-api-media-file-size-limits": {
    published: "2026-12-19",
    updated: "2026-12-28",
    label: "WhatsApp API file size limits",
    summary:
      "Photos up to 5 MB, video and audio 16 MB, documents 100 MB, why videos fail to send or play, and how voice notes work.",
    topic: "rules",
    minutes: 7,
    sources: [source.media, source.audio],
  },
  "whatsapp-business-display-name-rules": {
    published: "2026-12-19",
    updated: "2026-12-28",
    label: "WhatsApp display name rules",
    summary:
      "Meta's rules for the name customers see, the common reasons a name is rejected, and how to change it.",
    topic: "rules",
    minutes: 6,
    sources: [source.nameRules, source.names],
  },
} satisfies Record<string, Guide>;

export type GuideSlug = keyof typeof table;

export const guides: Record<GuideSlug, Guide> = table;

export const guideSlugs = Object.keys(table) as GuideSlug[];

/** When the landing pages last changed (prices, Meta rates, limits, guides). */
export const LANDING_UPDATED = "2026-12-28";
