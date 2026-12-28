/**
 * Every claim the site makes, in one place.
 *
 * The numbers here are the live ones — plan prices and ceilings are what
 * the product's `plans` table actually holds. There is no free trial
 * (removed 29 Sep 2026) — don't advertise one. Nothing here is aspirational;
 * if a value changes in the product it has to change here too.
 *
 * NB: don't name an export `process` — it shadows the Node global and
 * crashes the module at init with a TDZ error. (Learned on buraqtech.)
 */

export const site = {
  name: "hashChat",
  url: "https://hashchat.uk",
  // Every CTA on the site reads this one value.
  appUrl: "https://app.hashchat.uk",
  tagline: "WhatsApp CRM for teams",
  company: "Buraq Tech",
  companyUrl: "https://buraqtech.uk",
  // Every competitor ad in this market closes on a WhatsApp button with
  // a visible number, not a signup link — buyers here want to ask a
  // question before they create an account. Digits only for wa.me.
  whatsapp: "923119407860",
  whatsappDisplay: "+92 311 9407860",
  // The Android app the "Phone par bhi" feature and every plan's list
  // already promise. Until now the site claimed it and gave no way to
  // get it.
  //
  // On Google Play since 21 Oct 2026 (Pakistan only for now) — the only way
  // to get it: Play installs and updates it by itself. The website APK
  // (2.1.1) was retired on 23 Nov 2026.
  playStore: "https://play.google.com/store/apps/details?id=com.sikandar.wacrm",
} as const;

/**
 * The named human behind the product.
 *
 * Until now every piece of structured data on this site credited an
 * organisation and nobody in particular. Search engines and answer
 * engines both weight who wrote something, not just which company
 * published it -- a page attributable to a person with a traceable
 * history is a stronger thing to cite than an anonymous brand.
 *
 * `url` points at the portfolio rather than this site, because that is
 * where the person exists independently of the product. `sameAs` is for
 * other profiles of the SAME entity, so the company site does not belong
 * in it -- that relationship is `worksFor` / `founder` instead.
 */
export const founder = {
  name: "Sikandar Abbas",
  jobTitle: "Founder & Full Stack Developer",
  url: "https://sikandarabbas.com",
  sameAs: ["https://github.com/Sikandar-7"],
} as const;

/**
 * The operating company, letter for letter off the SECP documents.
 *
 * `entity` is the same string the footer prints and Meta's business
 * verification looks for -- it is never translated and never tidied.
 *
 * `address` is city level only. The registered office is the owner's
 * home, and on 2026-10-14 the owner asked for the street to come off the
 * site: /privacy and /terms identify the controller by legal name, CUIN
 * (the SECP registry holds the full address) and a working contact, and
 * offer the postal address on request. Do not add the street back.
 *
 * `contact` is the mailbox that actually receives mail today, and it is
 * deliberately the SAME one the app's own /privacy, /terms and
 * /data-deletion print. Both admin@ and support@ are Porkbun forwards to
 * the same inbox, so either would arrive -- but a customer reading two of
 * our pages should not be given two addresses, and support@ is the one
 * the app has carried since July.
 *
 * Do not swap it for a prettier privacy@ or legal@ until that forward
 * actually exists: a dead contact address on a policy page is worse than
 * a plain one, and it is the address a reviewer may write to.
 *
 * `dataRegion` is where the servers actually are. Stated because a
 * policy has to say where the data lives, and guessed data residency is
 * how these pages start lying.
 */
export const legal = {
  entity: "LOVE & JOY (SMC-PRIVATE) LIMITED",
  cuin: "0324937",
  /** SECP, Companies Act 2017, limited by shares. */
  incorporated: "30 January 2026",
  address: {
    city: "Lahore",
    province: "Punjab",
    country: "Pakistan",
  },
  contact: "support@hashchat.uk",
  dataRegion: "Kuala Lumpur, Malaysia",
  /**
   * Meta's domain-verification token for hashchat.uk, issued 2026-09-03 in
   * Business settings → Brand safety and suitability → Domains.
   *
   * It proves to Meta that whoever controls the business portfolio also
   * controls this domain. Not cosmetic: it is a documented unblocker for
   * Access Verification (Tech Provider), which is the gate Embedded Signup
   * sits behind.
   *
   * Meta rejects the tag if it is outside <head> or injected by client-side
   * JavaScript, which is why it goes through Next's `metadata` (rendered
   * server-side into <head>) rather than any runtime script. It must be on
   * the home page; the root layout puts it on every page, which satisfies
   * that and costs nothing.
   *
   * Once verified, do NOT delete it — Meta re-checks, and removing the tag
   * un-verifies the domain.
   */
  metaDomainVerification: "b2am2s63ti62l1iuhxa7j5e5zvucfu",
  /** Bump when the wording of /privacy or /terms actually changes. */
  updated: "2026-12-19",
} as const;

/** One line, for the places that print the address inline. */
export const legalAddressLine = [
  legal.address.city,
  legal.address.province,
  legal.address.country,
].join(", ");

/** Prefilled so the first message says something useful. */
export const waLink = (message: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;

// ------------------------------------------------------------
// Features, steps, plans — the FACTS and the stable ids.
//
// The wording lives in `i18n.ts`, keyed by these same ids (`icon`, `n`,
// `slug`), so a price or a ceiling still has exactly one definition
// while the sentence around it exists in three languages. Translating
// the site cannot make a number true in one language and wrong in
// another, which is the usual way this goes bad.
// ------------------------------------------------------------

/** Order is the order they render in. `icon` keys both the lucide map
 *  and the copy. */
export const featureKeys = [
  "inbox",
  "contacts",
  "pipeline",
  "broadcast",
  "automation",
  "flow",
  "ai",
  "mobile",
] as const;

export const stepKeys = ["01", "02", "03"] as const;

// ------------------------------------------------------------
// Setup videos — the two reels from the owner's channels (17 Nov 2026),
// one per way of connecting WhatsApp. Phone numbers and IDs in them are
// blurred. Served from /public with the moov atom at the front
// (ffmpeg -movflags +faststart), so playback starts before the whole
// file has arrived. `duration` is ISO 8601 for the VideoObject schema.
export const setupVideoKeys = ["newNumber", "businessApp"] as const;

export const setupVideos: Record<
  (typeof setupVideoKeys)[number],
  {
    src: string;
    /** What the page shows: 540x960 WebP, ~25 KB (the JPG was 110 KB for a 300 px slot). */
    poster: string;
    /** Full-size JPG for the VideoObject schema's thumbnailUrl. */
    thumbnail: string;
    duration: string;
  }
> = {
  newNumber: {
    src: "/videos/connect-new-number.mp4",
    poster: "/videos/connect-new-number.webp",
    thumbnail: "/videos/connect-new-number.jpg",
    duration: "PT1M20S",
  },
  businessApp: {
    src: "/videos/connect-whatsapp-business-app.mp4",
    poster: "/videos/connect-whatsapp-business-app.webp",
    thumbnail: "/videos/connect-whatsapp-business-app.jpg",
    duration: "PT1M22S",
  },
};

/** When the videos went on the site, for the VideoObject schema. */
export const setupVideosPublished = "2026-11-20T12:00:00+05:00";

// ------------------------------------------------------------
// Pricing — from the product's own `plans` table.
//
// Every ceiling here is enforced by the database, not merely displayed.
// Three statement triggers raise on the row that would cross the line:
// enforce_member_limit_on_insert on profiles, enforce_contact_limit_on_insert
// on contacts, and enforce_broadcast_msg_limit_on_insert on
// broadcast_recipients. That is exactly why they belong on a public page
// — a Basic customer sending their 251st broadcast message this month
// gets a hard error, and send time is the worst moment to learn that.
//
// NB: read prices off the live `plans` table, never from memory. This
// file said 2,000 for Basic from launch until Aug 2026; the product had
// always charged 1,500. On 2026-09-13 the owner set 2,000 / 3,500 /
// 6,500 with 2 / 4 / unlimited members and 250 / 2,000 / unlimited
// broadcast messages, and the plans table was changed to match (the
// product's migration 064) before this file was.
// ------------------------------------------------------------
export const plans = [
  {
    slug: "basic",
    name: "Basic",
    price: 2000,
    members: 2,
    contacts: 1000,
    broadcasts: 250,
    highlight: false,
  },
  {
    slug: "pro",
    name: "Pro",
    price: 3500,
    members: 4,
    contacts: 10000,
    broadcasts: 2000,
    highlight: true,
  },
  {
    slug: "business",
    name: "Business",
    price: 6500,
    members: null, // unlimited
    contacts: null, // unlimited
    broadcasts: null, // unlimited
    highlight: false,
  },
] as const;

export const CURRENCY = "PKR";

/** One-time setup charge on every plan, on top of the first month.
 *  Set by the owner on 2026-09-25. */
export const SETUP_FEE = 3000;

// ------------------------------------------------------------
// Coexistence — the WhatsApp Business app and hashChat on one number.
//
// Live on hashChat since 2026-09-13 and tested end to end. Only what
// has been seen working goes here; nothing about it reaches the site
// before that. The history window is Meta's. The button label is the
// app's own, quoted in English on every page because that is what the
// screen says.
// ------------------------------------------------------------
export const coexistence = {
  /** Past one-to-one chats Meta sends, once, at connect time. */
  historyDays: 180,
  /** The same window in the unit the landing page speaks in. */
  historyMonths: 6,
  /** Oldest WhatsApp Business app version Meta accepts for this. */
  minAppVersion: "2.24.17",
  /** Where the option lives in hashChat, and its exact label. */
  settingsPath: "Settings → WhatsApp",
  connectLabel: "Connect my WhatsApp Business app number",
} as const;

/** The landing page's three "keep your app" points, in render order.
 *  Keys the icons and the copy, like `featureKeys`. */
export const keepAppPointKeys = ["app", "history", "free"] as const;

// ------------------------------------------------------------
// Meta's messaging limits.
//
// Read off Meta's own developer docs, not off a competitor's blog —
// this is the number every provider in this market quotes wrong. The
// tier after verification is 2,000; the widely-copied "1,000" is the
// OLD ladder and this site was repeating it until 2026-08-31.
//
// The definition matters as much as the number: "the maximum number of
// unique WhatsApp user phone numbers your business can deliver messages
// to, outside of a customer service window, within a moving 24-hour
// period". It counts PEOPLE, not messages, and only the ones reached
// outside the 24-hour service window — replies to a customer never
// count against it.
//
// Meta revises these. Check the doc before quoting them anywhere new.
// ------------------------------------------------------------
export const metaLimits = {
  /** A new business portfolio starts here. */
  unverified: 250,
  /** Reached by verifying the business (or by 2,000 delivered
   *  high-quality template messages over a moving 30 days). */
  verified: 2000,
  /** Automatic from there. Meta "may" raise it, "based in part on your
   *  messaging quality and how much of your current limit you use", and
   *  "requirements can vary by business portfolio" (page of 17 Dec 2026).
   *  The older rule, half your limit in 7 days and a step within 6 hours, is
   *  gone from the page; do not write it back. */
  ladder: [10000, 100000] as const,
  /** Phone numbers a portfolio may register. */
  numbersUnverified: 2,
  numbersVerified: 20,
  /** Message templates per WhatsApp Business Account. */
  templatesUnverified: 250,
  templatesVerified: 6000,
  docsUrl:
    "https://developers.facebook.com/documentation/business-messaging/whatsapp/messaging-limits",
} as const;

// ------------------------------------------------------------
// What Meta charges per delivered message to a Pakistani number.
//
// Meta's USD rate card, effective 1 October 2026 (read 21 Nov 2026, page
// checked again 28 Dec 2026). Its notice for 1 January 2027 lowers India and
// Indonesia and raises Colombia; Pakistan is not in it. Rates can change only
// on 1 January, April, July and October, so look again each quarter:
// https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing
//
// PKR is not one of Meta's billing currencies, so the rupee figures are these
// times an exchange rate. The guides print them at `pkrPerUsd`; the cost
// calculator lets the reader type today's rate.
// ------------------------------------------------------------
export const metaRates = {
  usd: {
    marketing: 0.0473,
    utility: 0.015,
    authentication: 0.015,
    service: 0.015,
  },
  pkrPerUsd: 279,
  /** Service messages (replies) free each month, per phone number. */
  freeServicePerNumber: 1000,
  effective: "2026-10-01",
  /** Utility volume discount in Pakistan starts above this many a month. */
  utilityListRateUpTo: 150000,
} as const;

export type MetaCategory = keyof typeof metaRates.usd;

/** One message of this category in rupees, rounded to a paisa. Rounds a half up:
 *  0.015 x 279 is 4.185, which toFixed alone turns into 4.18, not 4.19. */
export const ratePkr = (category: MetaCategory, pkrPerUsd: number = metaRates.pkrPerUsd) =>
  Math.round(metaRates.usd[category] * pkrPerUsd * 100 + 1e-6) / 100;
