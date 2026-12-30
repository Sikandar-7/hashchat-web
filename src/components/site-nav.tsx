import Image from "next/image";
import Link from "next/link";

import { site } from "@/lib/content";
import { localeMeta, pricingPath, t, type Locale } from "@/lib/i18n";
import { LanguageSwitcher } from "./language-switcher";

export function SiteNav({ locale, onPricing = false }: { locale: Locale; onPricing?: boolean }) {
  const c = t(locale).nav;
  const home = localeMeta(locale).href;
  // Anchors point at the locale's own page, so a link from /ur scrolls
  // down /ur rather than throwing the reader onto another language
  // mid-read. Always with the path, never a bare "#features": the guides
  // and legal pages render this nav too, and a bare hash there points at
  // a section that page does not have. On the landing page itself the
  // browser treats "/#features" as a same-page jump.
  const at = (hash: string) => `${home}${hash}`;
  const links = [
    // What a visitor can use for free comes first. Until 28 Dec 2026 the
    // menu only held sections of the landing page, so nothing at the top of
    // any page said the guides existed.
    { href: "/guides", label: c.guides },
    { href: "/tools", label: c.tools },
    { href: at("#features"), label: c.features },
    { href: at("#how"), label: c.how },
    { href: pricingPath(locale), label: c.pricing },
    { href: at("#faq"), label: c.faq },
  ];
  const item = (l: (typeof links)[number], className: string) =>
    l.href.includes("#") ? (
      <a href={l.href} className={className}>
        {l.label}
      </a>
    ) : (
      <Link href={l.href} className={className}>
        {l.label}
      </Link>
    );
  return (
    <>
    <header className="sticky top-0 z-50 border-b border-line/60 bg-bg/80 backdrop-blur-xl">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:gap-6 sm:px-5"
      >
        <Link
          href={home}
          className="flex shrink-0 items-center gap-2.5"
          aria-label={`${site.name} — home`}
        >
          <Image
            src="/logo-96.png"
            alt=""
            width={32}
            height={32}
            className="size-8"
            priority
          />
          <span className="font-display text-lg font-bold tracking-tight">
            {site.name}
          </span>
        </Link>

        <ul className="hidden items-center gap-6 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              {item(l, "text-sm text-ink-muted transition-colors hover:text-ink")}
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-2">
          <LanguageSwitcher locale={locale} label={c.language} onPricing={onPricing} />
          <a
            href={`${site.appUrl}/login`}
            className="hidden rounded-lg px-3 py-2 text-sm font-medium text-ink-muted transition-colors hover:text-ink sm:block"
          >
            {c.signIn}
          </a>
          <a
            href={`${site.appUrl}/signup`}
            className="whitespace-nowrap rounded-lg bg-ink px-3 py-2 text-sm font-semibold text-bg sm:px-4 transition-opacity hover:opacity-90"
          >
            {c.getStarted}
          </a>
        </div>
      </nav>
    </header>
    {/* The same links on a phone or tablet. A strip that scrolls away with
        the page, outside the sticky bar, so it costs no reading room; and
        plain links, so there is no menu to find and open. */}
    <nav aria-label={c.more} className="border-b border-line/60 lg:hidden">
      <ul className="mx-auto flex max-w-6xl gap-x-1 overflow-x-auto px-3 [scrollbar-width:none]">
        {links.map((l) => (
          <li key={l.href} className="shrink-0">
            {item(
              l,
              "flex min-h-11 items-center px-2 text-sm text-ink-muted transition-colors hover:text-ink",
            )}
          </li>
        ))}
      </ul>
    </nav>
    </>
  );
}
