import { adsense } from "@/lib/ads";

/**
 * Google AdSense's site-wide code snippet, for ads on hashchat.uk itself
 * (added 19 Dec 2026, owner's request: show an ad when the site opens).
 *
 * The snippet only loads Google's script. Until AdSense approves the site
 * it shows nothing; once approved, ads appear where AdSense's Auto ads place
 * them (switched on, and limited, from AdSense > Ads), with no change here.
 * A plain <script async src> rather than next/script: React hoists it into
 * <head> in the server HTML, where AdSense's guide puts it, and it carries no
 * data-nscript attribute for AdSense to warn about.
 *
 * Rendered by app/(content)/layout.tsx only, which says which pages get it.
 */
export function AdsenseSiteScript() {
  if (!adsense.client) return null;
  return (
    <script
      async
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsense.client}`}
      crossOrigin="anonymous"
    />
  );
}
