import type { Metadata } from "next";
import Link from "next/link";

import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { guides, type GuideSlug } from "@/lib/guides";

/** Any address that doesn't exist. Next sends it with status 404 and noindex. */

export const metadata: Metadata = {
  title: "Page not found",
};

const POPULAR: readonly GuideSlug[] = [
  "whatsapp-business-api-pakistan",
  "whatsapp-business-api-pricing-pakistan",
  "whatsapp-message-template-examples",
  "whatsapp-number-banned",
];

export default function NotFound() {
  return (
    <>
      <SiteNav locale="en" />
      <main className="mx-auto max-w-3xl px-5 py-16 sm:py-24">
        <h1 className="font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
          This page doesn&rsquo;t exist
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-ink-muted">
          The address may be mistyped, or the page may have moved. These might be what you were looking
          for:
        </p>
        <ul className="mt-8 space-y-3">
          {POPULAR.map((slug) => (
            <li key={slug}>
              <Link href={`/${slug}`} className="text-brand-sky hover:underline">
                {guides[slug].label}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/guides" className="text-brand-sky hover:underline">
              All guides
            </Link>
          </li>
          <li>
            <Link href="/tools" className="text-brand-sky hover:underline">
              Free WhatsApp tools
            </Link>
          </li>
          <li>
            <Link href="/" className="text-brand-sky hover:underline">
              Home page
            </Link>
          </li>
        </ul>
        <p className="mt-10 leading-relaxed text-ink-muted">
          Did a link on this site bring you here?{" "}
          <Link href="/contact" className="text-ink underline underline-offset-4">
            Let us know
          </Link>{" "}
          and we will fix it.
        </p>
      </main>
      <SiteFooter locale="en" />
    </>
  );
}
