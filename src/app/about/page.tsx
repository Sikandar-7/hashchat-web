import type { Metadata } from "next";
import Link from "next/link";

import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { founder, legal, legalAddressLine, site } from "@/lib/content";

/**
 * /about — who makes hashChat and who stands behind it.
 *
 * Every fact here comes from src/lib/content.ts (the same table /privacy,
 * /terms and the footer read): the founder, the operating company exactly
 * as SECP registers it, the city (street on request only — see `legal`),
 * where the servers are. No invented history, team size or customer
 * numbers: if a claim is not in content.ts, it does not belong here.
 * Added 19 Dec 2026; who writes the guides, corrections and funding added 28
 * Dec 2026. The guides' bylines link to #author.
 */

const PAGE_URL = `${site.url}/about`;

export const metadata: Metadata = {
  title: "About hashChat",
  description:
    "hashChat is a WhatsApp CRM and team inbox for businesses in Pakistan, built by Sikandar Abbas at Buraq Tech on Meta's official WhatsApp Business API.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    title: "About hashChat",
    description: "Who builds hashChat, who operates it, and how it works with WhatsApp.",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
};

const FACTS = [
  { k: "Product", v: `${site.name} — ${site.tagline}` },
  { k: "Built by", v: `${founder.name}, ${founder.jobTitle}` },
  { k: "Studio", v: site.company },
  { k: "Operated by", v: legal.entity },
  { k: "Company number (SECP CUIN)", v: legal.cuin },
  { k: "Incorporated", v: legal.incorporated },
  { k: "Based in", v: legalAddressLine },
  { k: "Servers", v: legal.dataRegion },
] as const;

export default function AboutPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": `${PAGE_URL}/#page`,
        url: PAGE_URL,
        name: "About hashChat",
        inLanguage: "en-PK",
        about: { "@id": `${site.url}/#organization` },
      },
      {
        // The author the guides point at; same @id as on the home page.
        "@id": `${site.url}/#person`,
        "@type": "Person",
        name: founder.name,
        jobTitle: founder.jobTitle,
        url: founder.url,
        sameAs: founder.sameAs,
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${PAGE_URL}/#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "hashChat", item: site.url },
          { "@type": "ListItem", position: 2, name: "About", item: PAGE_URL },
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
          · About
        </p>

        <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
          About hashChat
        </h1>

        <p className="mt-5 text-lg leading-relaxed text-ink-muted">
          hashChat is a WhatsApp CRM and team inbox for businesses in Pakistan.
          It puts a business&rsquo;s WhatsApp number on Meta&rsquo;s official
          WhatsApp Business API, so a whole team can answer customers from one
          number, keep contacts and chats in one place, and send broadcasts with
          approved templates.
        </p>

        <div className="prose-invert mt-12 space-y-12">
          <section>
            <h2 className="font-display text-2xl font-bold">Why it exists</h2>
            <p className="mt-4 leading-relaxed text-ink-muted">
              Most businesses here run on WhatsApp, and most outgrow the free
              WhatsApp Business app the same way: one phone, a few people
              sharing it, chats lost when someone leaves, and bulk messages
              sent through unofficial tools that get numbers banned. hashChat
              is built for that point — the official API, a shared inbox, and
              plain answers about what WhatsApp allows.
            </p>
            <p className="mt-4 leading-relaxed text-ink-muted">
              It also lets a business keep its WhatsApp Business app on the
              same number through Meta&rsquo;s coexistence, so moving to the
              API does not mean giving up the app the owner already uses.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">Who is behind it</h2>
            <p className="mt-4 leading-relaxed text-ink-muted">
              hashChat is designed and built by{" "}
              <a href={founder.url} className="text-ink underline underline-offset-4">
                {founder.name}
              </a>
              , a full stack developer, at{" "}
              <a href={site.companyUrl} className="text-ink underline underline-offset-4">
                {site.company}
              </a>
              . The service is operated by {legal.entity}, a private limited
              company registered with the Securities and Exchange Commission
              of Pakistan.
            </p>
            <dl className="mt-6 divide-y divide-line/60 rounded-2xl border border-line bg-surface/60">
              {FACTS.map((f) => (
                <div key={f.k} className="flex flex-col gap-1 px-5 py-3 sm:flex-row sm:gap-6">
                  <dt className="text-sm text-ink-faint sm:w-56 sm:shrink-0">{f.k}</dt>
                  <dd className="text-ink">{f.v}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section id="author" className="scroll-mt-24">
            <h2 className="font-display text-2xl font-bold">
              Who writes the guides, and how
            </h2>
            <p className="mt-4 leading-relaxed text-ink-muted">
              {founder.name} writes the{" "}
              <Link href="/guides" className="text-ink underline underline-offset-4">
                guides
              </Link>{" "}
              and built the{" "}
              <Link href="/tools" className="text-ink underline underline-offset-4">
                free tools
              </Link>
              . Building hashChat means working with the WhatsApp Business API
              itself: message templates, the 24-hour window, Meta&rsquo;s error
              codes and its bills. The guides come out of that work and the
              questions around it.
            </p>
            <p className="mt-4 leading-relaxed text-ink-muted">
              This is how a guide is made:
            </p>
            <ul className="mt-4 list-disc space-y-3 ps-5 leading-relaxed text-ink-muted marker:text-ink-faint">
              <li>
                Every rule, limit and price comes from Meta&rsquo;s or
                WhatsApp&rsquo;s own pages. The links are at the end of each guide, so
                you can check them.
              </li>
              <li>
                Each guide shows the date its facts were last checked. When Meta
                changes a rule, we change the guide and the date.
              </li>
              <li>
                Where Meta doesn&rsquo;t say something, we say that it doesn&rsquo;t. Where a
                sentence is our opinion or advice, it reads as advice.
              </li>
              <li>
                We don&rsquo;t promise what nobody can: a number that is never banned, a
                guaranteed green tick, a template that is sure to pass.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">
              Mistakes and corrections
            </h2>
            <p className="mt-4 leading-relaxed text-ink-muted">
              WhatsApp&rsquo;s rules change several times a year and we can miss one.
              If you spot something wrong,{" "}
              <Link href="/contact" className="text-ink underline underline-offset-4">
                tell us
              </Link>
              . We check it against the source, correct the page and change its
              date. A larger correction is explained in the text: our{" "}
              <Link
                href="/whatsapp-green-tick-verification-pakistan"
                className="text-ink underline underline-offset-4"
              >
                green tick guide
              </Link>
              , for example, says what earlier versions got wrong.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">
              How this site is paid for
            </h2>
            <p className="mt-4 leading-relaxed text-ink-muted">
              hashChat earns its money from subscriptions. The guides and tools are
              free, and they mention hashChat where it is relevant, so read those
              parts knowing that we sell it. Where the free WhatsApp Business app
              is enough for you, the guides say so.
            </p>
            <p className="mt-4 leading-relaxed text-ink-muted">
              Some pages may also show advertisements served by Google. Advertisers
              don&rsquo;t choose what we write about and don&rsquo;t see it beforehand. What the
              ads mean for your data is in our{" "}
              <Link href="/privacy" className="text-ink underline underline-offset-4">
                privacy policy
              </Link>
              .
            </p>
          </section>

          <section className="rounded-2xl border border-line bg-surface/60 p-7">
            <h2 className="font-display text-xl font-bold">Get in touch</h2>
            <p className="mt-3 leading-relaxed text-ink-muted">
              Questions before you sign up, help with an account, or something
              on this site that is out of date — the{" "}
              <Link href="/contact" className="text-ink underline underline-offset-4">
                contact page
              </Link>{" "}
              has every way to reach us.
            </p>
          </section>
        </div>
      </main>

      <SiteFooter locale="en" />
    </>
  );
}
