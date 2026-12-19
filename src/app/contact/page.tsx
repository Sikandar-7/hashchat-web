import type { Metadata } from "next";
import Link from "next/link";

import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { legal, legalAddressLine, site, waLink } from "@/lib/content";

/**
 * /contact — the ways to reach us that actually work today.
 *
 * Only the two channels src/lib/content.ts vouches for: the support@ mailbox
 * (`legal.contact`, the same one /privacy and /terms print) and the WhatsApp
 * number every CTA uses. City only; the registered street address is given
 * on request, as /privacy says (owner's decision, 14 Oct 2026). No promised
 * reply times or office hours: nothing in content.ts backs one.
 * Added 19 Dec 2026.
 */

const PAGE_URL = `${site.url}/contact`;

export const metadata: Metadata = {
  title: "Contact hashChat",
  description:
    "Reach hashChat on WhatsApp or by email for questions before signing up, help with your account, privacy requests or corrections to our guides.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    title: "Contact hashChat",
    description: "WhatsApp and email — the ways to reach us.",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
};

const card =
  "rounded-2xl border border-line bg-surface/60 p-6";

export default function ContactPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": `${PAGE_URL}/#page`,
        url: PAGE_URL,
        name: "Contact hashChat",
        inLanguage: "en-PK",
        about: { "@id": `${site.url}/#organization` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${PAGE_URL}/#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "hashChat", item: site.url },
          { "@type": "ListItem", position: 2, name: "Contact", item: PAGE_URL },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteNav locale="en" />

      <main className="mx-auto max-w-3xl px-5 py-16 sm:py-24">
        <p className="text-sm text-ink-faint">
          <Link href="/" className="hover:text-ink-muted">
            hashChat
          </Link>{" "}
          · Contact
        </p>

        <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
          Contact us
        </h1>

        <p className="mt-5 text-lg leading-relaxed text-ink-muted">
          Ask before you sign up, get help with your account, or tell us about
          a mistake in one of our guides.
        </p>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          <div className={card}>
            <p className="text-sm text-ink-faint">WhatsApp</p>
            <p className="mt-1 font-display text-xl font-bold text-ink">{site.whatsappDisplay}</p>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              The quickest way to ask a question about hashChat.
            </p>
            <a
              href={waLink("Assalam o alaikum — hashChat ke baare mein ek sawal hai.")}
              target="_blank"
              rel="noopener noreferrer"
              className="brand-gradient mt-5 inline-block rounded-xl px-5 py-3 text-sm font-semibold text-white"
            >
              Message us on WhatsApp
            </a>
          </div>

          <div className={card}>
            <p className="text-sm text-ink-faint">Email</p>
            <p className="mt-1 font-display text-xl font-bold text-ink break-all">{legal.contact}</p>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              For account help, billing, privacy requests and anything you
              want in writing.
            </p>
            <a
              href={`mailto:${legal.contact}`}
              className="mt-5 inline-block rounded-xl border border-line bg-surface-2 px-5 py-3 text-sm font-semibold text-ink"
            >
              Send an email
            </a>
          </div>
        </div>

        <div className="prose-invert mt-14 space-y-10">
          <section>
            <h2 className="font-display text-2xl font-bold">Already a customer?</h2>
            <p className="mt-4 leading-relaxed text-ink-muted">
              Sign in at{" "}
              <a href={`${site.appUrl}/login`} className="text-ink underline underline-offset-4">
                app.hashchat.uk
              </a>
              . When you write to us about your account, send it from the
              email address you signed up with so we can find it.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">Privacy and your data</h2>
            <p className="mt-4 leading-relaxed text-ink-muted">
              How we handle your data is in our{" "}
              <Link href="/privacy" className="text-ink underline underline-offset-4">
                privacy policy
              </Link>
              . To have your account and its data removed, follow the steps on
              the{" "}
              <Link href="/data-deletion" className="text-ink underline underline-offset-4">
                data deletion
              </Link>{" "}
              page.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">Company details</h2>
            <p className="mt-4 leading-relaxed text-ink-muted">
              hashChat is operated by {legal.entity} (SECP CUIN {legal.cuin}),{" "}
              {legalAddressLine}. Our postal address is available on request
              by email.
            </p>
          </section>
        </div>
      </main>

      <SiteFooter locale="en" />
    </>
  );
}
