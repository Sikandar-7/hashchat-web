import type { Metadata } from "next";
import Link from "next/link";

import { EnforcementSteps } from "@/components/guide-figures";
import { GuideByline, GuideEnd } from "@/components/guide-parts";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { founder, site, waLink } from "@/lib/content";
import { guides } from "@/lib/guides";

/**
 * "WhatsApp number banned — what now?" The most common worry in this
 * market, and the one most often sold against ("anti-ban", "unban
 * service"). Every rule here is WhatsApp's or Meta's own (read 28 Nov 2026):
 *   https://faq.whatsapp.com/723378546580115 (bans, WhatsApp Business app)
 *   https://faq.whatsapp.com/465883178708358 (bans, WhatsApp)
 *     - "spam, scams or if it puts WhatsApp users' safety at risk"; the
 *       Business Messaging Policy / Commerce Policy ("tries to sell items
 *       prohibited by our policies")
 *     - "tap Request review in the app"; "If you don't see an option to
 *       request a review, it means the ban is final and can't be appealed"
 *     - "Most reviews are completed within 24 hours"; "We only review one
 *       phone number per appeal"
 *     - "Only WhatsApp can ban or unban a WhatsApp Business account.
 *       Third-party services can't ban your account or remove your
 *       account ban."
 *     - "You can't access your chat history or backups while your account
 *       is banned"; a new number's previous owner may have been banned
 *   https://developers.facebook.com/documentation/business-messaging/whatsapp/policy-enforcement
 *     - warning first; then 1 or 3 day block on templates; 5, 7 or 30 day
 *       block on all messages; account lock (appeal only); permanent
 *       disable; immediate offboarding for severe harm; "excessive
 *       negative feedback"
 *     - appeal: Business Support Home → Messaging account → Request
 *       Review; "typically takes 24 to 48 hours"; "Not all spam violations
 *       might be appealed"
 *   https://developers.facebook.com/documentation/business-messaging/whatsapp/business-phone-numbers/phone-numbers
 *     - a banned number "must be unbanned via the appeal process first"
 *       before it can be registered on the API
 */

const SLUG = "whatsapp-number-banned";
const PAGE_URL = `${site.url}/${SLUG}`;
/** First live / last real change to what the page says — src/lib/guides.ts. */
const { published: PUBLISHED, updated: UPDATED } = guides[SLUG];

export const metadata: Metadata = {
  title: "WhatsApp Business Number Banned? What to Do",
  description:
    "Why WhatsApp bans business numbers, how to appeal on the app and on the API, how long reviews take, and why no one can unban a number for you.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "article",
    url: PAGE_URL,
    title: "WhatsApp business number banned? What to do",
    description: "Why bans happen, how to appeal, and why no one can unban a number for you.",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
};

const API_STEPS = [
  { step: "Warning", what: "Meta tells you which policy was broken. Nothing is blocked yet." },
  { step: "1 or 3 days", what: "No marketing, utility or authentication templates, and no new numbers on the account." },
  { step: "5, 7 or 30 days", what: "No messages at all, and no new numbers." },
  { step: "Account lock", what: "No messages until an appeal removes it." },
  { step: "Disabled", what: "Off the platform for good, after repeated warnings and blocks." },
] as const;

const FAQ = [
  {
    q: "Why was my WhatsApp business number banned?",
    a: "WhatsApp does not tell you the exact reason. Its own examples are spam, scams, putting users' safety at risk, and — for businesses — breaking the WhatsApp Business Messaging Policy or Commerce Policy, such as selling prohibited items. If the number is new to you, the previous owner may have been banned.",
  },
  {
    q: "How do I get my WhatsApp number unbanned?",
    a: "Open WhatsApp on the banned number and tap Request review. If there is no Request review option, WhatsApp says the ban is final and cannot be appealed. Most reviews finish within 24 hours, and you get a WhatsApp notification with the decision.",
  },
  {
    q: "Can someone unban my number for money?",
    a: "No. WhatsApp's own words: only WhatsApp can ban or unban a WhatsApp Business account, and third-party services can't remove a ban. Contacting WhatsApp outside the review process does not speed it up either.",
  },
  {
    q: "Does the WhatsApp Business API stop bans?",
    a: "No. The API is the channel Meta built for business messaging, so business-sized volume is normal there, but Meta enforces its policies on it too: a warning, then template and messaging blocks of 1 to 30 days, an account lock, and finally a disabled account.",
  },
  {
    q: "Can I move a banned number to the API?",
    a: "Not while it is banned. Meta only registers a banned number on the API after it has been unbanned through WhatsApp's appeal.",
  },
  {
    q: "Will I get my chats back after a ban?",
    a: "Not while the number is banned — WhatsApp says chat history and backups cannot be accessed during a ban. After an unban you verify the number again to get back in.",
  },
] as const;

export default function NumberBannedPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${PAGE_URL}/#article`,
        headline: "WhatsApp business number banned: why it happens and what to do",
        description:
          "Why WhatsApp bans business numbers, how to appeal on the app and the API, how long reviews take, and why no one can unban a number for you.",
        datePublished: PUBLISHED,
        dateModified: UPDATED,
        inLanguage: "en-PK",
        author: {
          "@id": `${site.url}/#person`,
          "@type": "Person",
          name: founder.name,
        },
        publisher: { "@id": `${site.url}/#organization` },
        mainEntityOfPage: PAGE_URL,
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${PAGE_URL}/#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "hashChat", item: site.url },
          { "@type": "ListItem", position: 2, name: "Number banned", item: PAGE_URL },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${PAGE_URL}/#faq`,
        mainEntity: FAQ.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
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
          · Guide
        </p>

        <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
          Your WhatsApp number got banned. Now what?
        </h1>

        <p className="mt-5 text-lg leading-relaxed text-ink-muted">
          What WhatsApp says causes bans, the one real way to appeal, how long
          it takes — and why anyone selling an &ldquo;unban&rdquo; is selling
          nothing.
        </p>

        <GuideByline slug="whatsapp-number-banned" />

        <div className="prose-invert mt-12 space-y-12">
          <section>
            <h2 className="font-display text-2xl font-bold">The short answer</h2>
            <p className="mt-4 leading-relaxed text-ink-muted">
              Open WhatsApp on the banned number and tap{" "}
              <strong className="text-ink">Request review</strong>. Most reviews
              finish within 24 hours. If there is no Request review option,
              WhatsApp says the ban is final.
            </p>
            <p className="mt-4 leading-relaxed text-ink-muted">
              Nobody else can lift it. In WhatsApp&rsquo;s own words, only
              WhatsApp can ban or unban a business account, and third-party
              services can&rsquo;t remove a ban — so an &ldquo;unban
              service&rdquo; is taking your money for something it cannot do.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">Why numbers get banned</h2>
            <p className="mt-4 leading-relaxed text-ink-muted">
              WhatsApp does not give a specific reason for a ban. The examples it
              does give are:
            </p>
            <ul className="mt-4 space-y-3 leading-relaxed text-ink-muted">
              <li>
                <strong className="text-ink">Spam</strong> — messages people did
                not ask for. On the API, Meta also acts on{" "}
                <strong className="text-ink">excessive negative feedback</strong>
                : blocks and reports from the people you message.
              </li>
              <li>
                <strong className="text-ink">Scams</strong>, and anything that
                puts WhatsApp users&rsquo; safety at risk.
              </li>
              <li>
                <strong className="text-ink">Selling prohibited items</strong> —
                WhatsApp&rsquo;s Business Messaging Policy and Commerce Policy
                list what businesses may not sell or promote.
              </li>
              <li>
                <strong className="text-ink">A previous owner.</strong> If the
                number is new to you, whoever had it before may have been
                banned.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">Appealing on the WhatsApp Business app</h2>
            <ol className="mt-4 space-y-3 leading-relaxed text-ink-muted">
              <li>
                <strong className="text-ink">1.</strong> Open WhatsApp Business
                on the banned number and tap{" "}
                <strong className="text-ink">Request review</strong>.
              </li>
              <li>
                <strong className="text-ink">2.</strong> Wait for the WhatsApp
                notification with the decision. Most reviews finish within 24
                hours, and WhatsApp reviews one phone number per appeal.
              </li>
              <li>
                <strong className="text-ink">3.</strong> Don&rsquo;t chase it
                elsewhere: WhatsApp says contacting it outside the review, or
                from someone else&rsquo;s account, neither speeds it up nor
                changes the decision.
              </li>
            </ol>
            <p className="mt-4 leading-relaxed text-ink-muted">
              While the number is banned you cannot open its chat history or
              backups, and a Meta Verified subscription on it is cancelled.
              After an unban you verify the number again to get back in.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">On the WhatsApp Business API</h2>
            <p className="mt-4 leading-relaxed text-ink-muted">
              The API does not make a number ban-proof — anyone promising that is
              selling a myth. What is different is how Meta enforces there: in
              steps, with a warning first.
            </p>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-line">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-line bg-surface-2">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Step</th>
                    <th className="px-4 py-3 font-semibold">What stops</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {API_STEPS.map((s) => (
                    <tr key={s.step}>
                      <th scope="row" className="px-4 py-3 align-top font-medium text-ink">
                        {s.step}
                      </th>
                      <td className="px-4 py-3 align-top text-ink-muted">{s.what}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 leading-relaxed text-ink-muted">
              Severe harm — scams, child exploitation, terrorism, illegal drugs —
              skips the steps and the account is removed at once. To appeal,
              open <strong className="text-ink">Business Support Home</strong>,
              choose the WhatsApp account, pick the violation and press{" "}
              <strong className="text-ink">Request Review</strong>; the decision
              comes through Business Manager, typically in 24 to 48 hours. Not
              every spam violation can be appealed — sometimes the only option
              is to wait for the block to end.
            </p>
            <p className="mt-4 leading-relaxed text-ink-muted">
              A banned number also cannot be moved to the API until WhatsApp has
              unbanned it.
            </p>
            <EnforcementSteps />
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">Keeping the next number safe</h2>
            <ul className="mt-4 space-y-3 leading-relaxed text-ink-muted">
              <li>
                <strong className="text-ink">Message people who asked</strong> —
                customers who wrote to you, or who opted in. Bought and scraped
                lists are where blocks and reports come from.
              </li>
              <li>
                <strong className="text-ink">Make stopping easy</strong>, and
                respect it.
              </li>
              <li>
                <strong className="text-ink">Send less often than you want to.</strong>{" "}
                Quality is measured by how people react, and it decides your{" "}
                <Link href="/whatsapp-business-api-messaging-limits" className="text-brand-sky hover:underline">
                  messaging limit
                </Link>{" "}
                too.
              </li>
              <li>
                <strong className="text-ink">Check the Commerce Policy</strong>{" "}
                before you promote a product category on WhatsApp.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">Questions people ask</h2>
            <div className="mt-6 divide-y divide-line rounded-2xl border border-line bg-surface/60">
              {FAQ.map((f) => (
                <details key={f.q} className="group px-6 py-5">
                  <summary className="cursor-pointer font-medium [&::-webkit-details-marker]:hidden">
                    {f.q}
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          <GuideEnd slug="whatsapp-number-banned" />

          <section>
            <h2 className="font-display text-2xl font-bold">Read next</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <Link
                href="/whatsapp-business-api-pakistan"
                className="rounded-2xl border border-line bg-surface/60 p-5 transition hover:border-brand-sky"
              >
                <p className="font-medium text-ink">Getting the API</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  What you need in Pakistan, and what it costs.
                </p>
              </Link>
              <Link
                href="/how-to-send-whatsapp-broadcast-pakistan"
                className="rounded-2xl border border-line bg-surface/60 p-5 transition hover:border-brand-sky"
              >
                <p className="font-medium text-ink">Broadcasts that arrive</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  Templates, opt-in and quality, done right.
                </p>
              </Link>
              <Link
                href="/whatsapp-business-api-messaging-limits"
                className="rounded-2xl border border-line bg-surface/60 p-5 transition hover:border-brand-sky"
              >
                <p className="font-medium text-ink">Messaging limits</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  How many people you can message, and how it rises.
                </p>
              </Link>
            </div>
          </section>

          <section className="rounded-2xl border border-line bg-surface/60 p-7">
            <h2 className="font-display text-xl font-bold">Where hashChat fits</h2>
            <p className="mt-3 leading-relaxed text-ink-muted">
              hashChat puts your number on Meta&rsquo;s official API and shows
              what Meta reports about it on every page — a restriction, a ban,
              a missing payment method — with the link to fix it. It cannot promise a number will never be banned; nobody
              honestly can.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={`${site.appUrl}/signup`}
                className="brand-gradient rounded-xl px-5 py-3 text-center text-sm font-semibold text-white"
              >
                Create account
              </a>
              <a
                href={waLink("Assalam o alaikum — mera WhatsApp number ban ho gaya hai. Ab kya karein?")}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-line bg-surface-2 px-5 py-3 text-center text-sm font-semibold text-ink"
              >
                Ask on WhatsApp
              </a>
            </div>
          </section>
        </div>
      </main>

      <SiteFooter locale="en" />
    </>
  );
}
