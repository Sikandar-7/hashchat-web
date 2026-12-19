"use client";

import { usePathname } from "next/navigation";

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
 * Not on /ad-frame: the panel's ad slot loads the script itself for its own
 * ad unit, and Auto ads have no business inside that small frame. When Auto
 * ads are switched on, also exclude hashchat.uk/ad-frame in AdSense's page
 * exclusions, since the frame's own snippet would otherwise let them in.
 */
export function AdsenseSiteScript() {
  const pathname = usePathname();
  if (!adsense.client || pathname?.startsWith("/ad-frame")) return null;
  return (
    <script
      async
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsense.client}`}
      crossOrigin="anonymous"
    />
  );
}
