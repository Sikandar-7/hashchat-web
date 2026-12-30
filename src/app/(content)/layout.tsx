import { AdsenseSiteScript } from "@/components/adsense-site-script";

/**
 * The pages people come to read or use: the home page, its Urdu version, the
 * guides and the free tools. Only these carry Google's ad code. (The folder's
 * brackets keep it out of the URLs.)
 *
 * The code used to sit in the root layout, on every page (until 28 Dec 2026).
 * That put it on pages Google's own rules keep ads off:
 *   - /roman: "placing Google ad code on pages with content primarily in an
 *     unsupported language is not permitted" (support.google.com/adsense
 *     answer 9727); its list has English and Urdu but not Roman Urdu;
 *   - /guides and /tools, which are lists of links ("navigation" screens in
 *     Google's publisher policies);
 *   - /pricing (in each language), which is about our own plans;
 *   - about, contact, download, the legal pages and 404, which are there to be
 *     used, not read;
 *   - /ad-frame, the card the app frames.
 * A new guide or tool belongs in this folder; anything else outside it. When
 * Auto ads are switched on, exclude the pages above in AdSense > Ads as well:
 * a visitor who moves on without a reload keeps the script already loaded.
 */
export default function ContentLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <AdsenseSiteScript />
      {children}
    </>
  );
}
