import Image from "next/image";
import Link from "next/link";

import { PlayBadge } from "@/components/play-badge";
import { site } from "@/lib/content";
import { guideSlugs, guides } from "@/lib/guides";
import { localeMeta, pricingPath, t, type Locale } from "@/lib/i18n";
import { tools, toolSlugs } from "@/lib/tools";

export function SiteFooter({ locale }: { locale: Locale }) {
  const c = t(locale).footer;
  const home = localeMeta(locale).href;
  // With the path, never a bare hash -- see site-nav.tsx.
  const at = (hash: string) => `${home}${hash}`;
  return (
    <footer className="border-t border-line/60 py-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2.5">
            <Image
              src="/logo-96.png"
              alt=""
              width={28}
              height={28}
              className="size-7"
            />
            <span className="font-display font-bold">{site.name}</span>
          </div>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-faint">
            {c.blurb}
          </p>
          <PlayBadge className="mt-5" />
        </div>

        <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
          <a href={at("#features")} className="text-ink-muted hover:text-ink">
            {c.features}
          </a>
          <Link href={pricingPath(locale)} className="text-ink-muted hover:text-ink">
            {c.pricing}
          </Link>
          <a href={at("#faq")} className="text-ink-muted hover:text-ink">
            {c.faq}
          </a>
          {/* The features list and every plan already promise an Android
              app; this hands it over through Google Play, the only way to
              get it since the website APK was retired (23 Nov 2026). */}
          <a
            href={site.playStore}
            target="_blank"
            rel="noopener"
            className="text-ink-muted hover:text-ink"
          >
            {c.android}
          </a>
          <a
            href={`${site.appUrl}/login`}
            className="text-ink-muted hover:text-ink"
          >
            {c.signIn}
          </a>
        </nav>
      </div>

      {/* Every guide, from every page. Until 23 Nov 2026 nothing on the
          landing pages linked to them, so they were reachable only from
          each other and the sitemap. Guides are English on every locale:
          that is the language their queries are typed in. */}
      <nav
        aria-label={c.guides}
        className="mx-auto mt-10 max-w-6xl border-t border-line/60 px-5 pt-6 text-sm"
      >
        <p className="font-medium text-ink-muted">{c.guides}</p>
        <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2" dir="ltr" lang="en">
          {guideSlugs.map((slug) => (
            <li key={slug}>
              <Link href={`/${slug}`} className="text-ink-faint hover:text-ink">
                {guides[slug].label}
              </Link>
            </li>
          ))}
        </ul>
        {/* The /guides index (19 Dec 2026): every guide with its summary. */}
        <Link href="/guides" className="mt-4 inline-block text-ink-muted hover:text-ink">
          {c.allGuides} &rarr;
        </Link>

        <p className="mt-6 font-medium text-ink-muted">
          <Link href="/tools" className="hover:text-ink">
            {c.tools}
          </Link>
        </p>
        <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2" dir="ltr" lang="en">
          {toolSlugs.map((slug) => (
            <li key={slug}>
              <Link href={`/tools/${slug}`} className="text-ink-faint hover:text-ink">
                {tools[slug].label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mx-auto mt-10 flex max-w-6xl flex-col gap-4 border-t border-line/60 px-5 pt-6 text-sm text-ink-faint sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>

        {/* Legal links sit in this strip rather than the nav above, and
            on every page rather than one. Two of the three are the URLs
            Meta's app settings point at -- the reviewer following them
            is the reader this row exists for -- and the third is what a
            customer goes looking for when they want out. Putting them
            up with Pricing would make them compete with the links that
            sell; burying them in a single page would fail the check. */}
        <nav
          aria-label="Legal"
          className="flex flex-wrap gap-x-6 gap-y-2 sm:justify-center"
        >
          <Link href="/privacy" className="hover:text-ink-muted">
            {c.privacy}
          </Link>
          <Link href="/terms" className="hover:text-ink-muted">
            {c.terms}
          </Link>
          <Link href="/data-deletion" className="hover:text-ink-muted">
            {c.deletion}
          </Link>
          {/* Who we are and how to reach us (19 Dec 2026) -- readers and
              ad/app reviewers look for both, and neither page existed. */}
          <Link href="/about" className="hover:text-ink-muted">
            {c.about}
          </Link>
          <Link href="/contact" className="hover:text-ink-muted">
            {c.contact}
          </Link>
        </nav>

        <p>
          {c.productOfBefore}
          <a
            href={site.companyUrl}
            className="text-ink-muted underline underline-offset-4 hover:text-ink"
          >
            {site.company}
          </a>
          {c.productOfAfter}
        </p>
      </div>

      {/* Meta ki business verification website par legal entity ka naam
          dhoondti hai -- 2026-08-23 ki refusal ki wajah yehi thi: "your
          legal business name must be present on the website". SECP ke
          incorporation documents se haraf-ba-haraf liya gaya naam -- ise
          "theek" karne ki koshish mat karna.

          Registered address yahan JAAN BUJH KAR nahi hai. Woh kuch der
          laga raha, is soch par ke usi refusal mein address ka bhi zikr
          tha -- magar refusal ka woh hissa upload kiye gaye *document*
          ke baare mein tha ("The document submitted to verify the
          business address ... isn't an accepted type"), website ke baare
          mein nahi. Aur woh ghar ka pata hai. Kisi verification ne waqai
          site par maanga to /terms par jaye, footer par nahi. */}
      <div className="mx-auto mt-6 max-w-6xl border-t border-line/60 px-5 pt-6 text-xs leading-relaxed text-ink-faint">
        <p>
          {c.legalBefore}
          {/* The legal name is never translated: Meta's business
              verification looks for this exact string on the site, and
              the 2026-08-23 refusal was for its absence. Taken letter
              for letter from the SECP incorporation documents. */}
          <span className="text-ink-muted" dir="ltr">
            LOVE &amp; JOY (SMC-PRIVATE) LIMITED
          </span>
          {c.legalAfter}
        </p>
        {/* Required alongside the Play badge (Google's badge guidelines). */}
        <p className="mt-2" dir="ltr">
          Google Play and the Google Play logo are trademarks of Google LLC.
        </p>
      </div>
    </footer>
  );
}
