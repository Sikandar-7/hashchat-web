/**
 * Ads in the hashChat panel (app.hashchat.uk), for workspaces on the Basic
 * and Pro plans.
 *
 * The panel never loads Google's ad script itself. It frames /ad-frame from
 * this site instead, so AdSense runs on hashchat.uk — the domain AdSense
 * approves — and, being cross-origin, cannot read the panel's page: customer
 * names, phone numbers and chats stay out of reach of third-party code.
 *
 * Leave `slots` empty: every slot then shows our own "go ad-free" card. Do not
 * put Google ad units in it (28 Dec 2026). AdSense wants ads beside content on
 * the page that carries them; /ad-frame is a page with nothing but the ad on
 * it, inside a signed-in app, and that can cost the whole account. `client`
 * also drives the verification tag in the root layout, and matches
 * public/ads.txt and public/app-ads.txt.
 */
export type AdSlot = "sidebar" | "mobile" | "top";

export const adsense: { client: string; slots: Record<AdSlot, string> } = {
  // "ca-pub-…" from AdSense → Account → Settings.
  client: "ca-pub-8375793119069622",
  // Ad unit ids from AdSense → Ads → By ad unit (one per placement).
  slots: { sidebar: "", mobile: "", top: "" },
};

/** Only the panel may frame /ad-frame (see next.config.ts). */
export const PANEL_ORIGIN = "https://app.hashchat.uk";
