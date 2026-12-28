import type { Metadata } from "next";
import Link from "next/link";

import { LimitLadder } from "@/components/guide-figures";
import { GuideByline, GuideEnd } from "@/components/guide-parts";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { founder, site, waLink } from "@/lib/content";
import { guides } from "@/lib/guides";

/**
 * How many people a business can message on the WhatsApp Business API.
 *
 * Every rule below is Meta's, quoted or closely paraphrased from its own
 * pages (read 23 Nov 2026, limits page again 28 Dec 2026):
 *   https://developers.facebook.com/documentation/business-messaging/whatsapp/messaging-limits
 *     - "the maximum number of unique WhatsApp user phone numbers your
 *       business can deliver messages to, outside of a customer service
 *       window, within a moving 24-hour period"
 *     - set at the business portfolio level, shared by all its numbers
 *     - 250 for new portfolios; 2,000 / 10,000 / 100,000 / unlimited
 *     - 250 -> 2,000: verify the business, have the partner verify it, or
 *       2,000 delivered high-quality template messages outside service
 *       windows to unique numbers in a moving 30 days; Meta then approves
 *       or denies
 *     - above that Meta "may automatically increase it further based in part
 *       on your messaging quality and how much of your current limit you
 *       use. Requirements can vary by business portfolio" (page of 17 Dec
 *       2026; the old "half in 7 days, within 6 hours" rule is gone)
 *     - WhatsApp Manager > Account tools > Messaging limits;
 *       field whatsapp_business_manager_messaging_limit
 *   https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/template-quality
 *     - RED / YELLOW templates "may soon become paused or disabled"
 *   https://developers.facebook.com/documentation/business-messaging/whatsapp/support/error-codes
 *     - 131048, 131049, 131056, 130429 descriptions
 * Deliberately NOT claimed, because those pages do not say it: that a low
 * quality rating lowers the limit, or what exactly happens to sends past
 * the limit. Keep it that way unless Meta writes it down.
 */

const SLUG = "whatsapp-business-api-messaging-limits";
const PAGE_URL = `${site.url}/${SLUG}`;
/** First live / last real change to what the page says — src/lib/guides.ts. */
const { published: PUBLISHED, updated: UPDATED } = guides[SLUG];

export const metadata: Metadata = {
  title: "WhatsApp Business API Messaging Limits (2026)",
  description:
    "How many people a business can message on the WhatsApp Business API each day, why the limit is shared across your portfolio, and how it rises.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "article",
    url: PAGE_URL,
    title: "WhatsApp Business API messaging limits",
    description:
      "How many people you can message each day, why it is shared, and how it rises.",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
};

const TIERS = [
  { tier: "250", how: "Where every newly created business portfolio starts." },
  {
    tier: "2,000",
    how: "Verify your business — or have the partner who onboarded you verify it — or deliver 2,000 high-quality template messages to unique people within 30 days. Meta then reviews your message quality and approves or denies.",
  },
  {
    tier: "10,000",
    how: "Meta may raise it by itself, based partly on your message quality and how much of the current limit you use.",
  },
  { tier: "100,000", how: "The same way, one level up." },
  { tier: "Unlimited", how: "The same way, the top level." },
] as const;

const COUNTS = [
  { what: "Replying to a customer within 24 hours of their message", counts: "No — it is inside a customer service window" },
  { what: "A template to someone who has not messaged you in 24 hours", counts: "Yes, once for that person in the 24 hours" },
  { what: "Three templates to the same person in a day", counts: "Once — the limit counts people, not messages" },
  { what: "The same broadcast from two of your numbers", counts: "Against one shared limit — it is per portfolio" },
] as const;

const OTHER_LIMITS = [
  {
    name: "Too many to one person",
    body: "Meta can refuse messages when one number sends too many to the same recipient in a short time (error 131056).",
  },
  {
    name: "Marketing fatigue",
    body: "A marketing message may not be delivered to someone who is getting too many, “to maintain healthy ecosystem engagement” (error 131049). Retrying does not guarantee delivery.",
  },
  {
    name: "Blocks and spam flags",
    body: "When too many earlier messages were blocked or flagged as spam, Meta can restrict how many a number may send (error 131048).",
  },
  {
    name: "Speed",
    body: "Separate from all of the above, each number has a messages-per-second throughput (error 130429 when it is reached).",
  },
] as const;

const FAQ = [
  {
    q: "What is the WhatsApp Business API messaging limit?",
    a: "The most unique people your business can deliver messages to outside a customer service window in a moving 24 hours. New business portfolios start at 250. It rises to 2,000, then 10,000, 100,000 and unlimited.",
  },
  {
    q: "Do replies to customers count against the limit?",
    a: "No. A reply within 24 hours of a customer's own message is inside the customer service window, and the limit only counts messages delivered outside one. A busy support inbox does not touch it; a cold broadcast does.",
  },
  {
    q: "Is the limit per phone number?",
    a: "No. Meta sets it for the whole business portfolio and shares it between every number in it, so one number can use up the allowance for all of them. Adding a second number does not add a second limit.",
  },
  {
    q: "How do I get from 250 to 2,000?",
    a: "Verify your business with Meta, have the partner who onboarded you verify it, or deliver 2,000 high-quality template messages to unique people outside customer service windows within 30 days. Meta then reviews your message quality and approves or denies the increase.",
  },
  {
    q: "Can I pay for a higher limit?",
    a: "Meta lists no way to buy one. Above 2,000 Meta may raise it by itself, based partly on your message quality and how much of your current limit you use. The Messaging limits tab in WhatsApp Manager shows what your own account needs.",
  },
  {
    q: "Where do I see my current limit?",
    a: "In WhatsApp Manager under Account tools, then Messaging limits. In hashChat it is on Settings → WhatsApp, in the Meta usage card, as the daily limit for new chats.",
  },
] as const;

export default function MessagingLimitsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${PAGE_URL}/#article`,
        headline: "WhatsApp Business API messaging limits, explained",
        description:
          "How many people a business can message on the WhatsApp Business API each day, why the limit is shared across the business portfolio, and how it rises.",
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
          {
            "@type": "ListItem",
            position: 2,
            name: "Messaging limits",
            item: PAGE_URL,
          },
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
          WhatsApp messaging limits, explained
        </h1>

        <p className="mt-5 text-lg leading-relaxed text-ink-muted">
          The number that decides how big a broadcast can be — what it
          counts, why your numbers share it, and the only ways it goes up.
        </p>

        <GuideByline slug="whatsapp-business-api-messaging-limits" />

        <div className="prose-invert mt-12 space-y-12">
          <section>
            <h2 className="font-display text-2xl font-bold">
              The short answer
            </h2>
            <p className="mt-4 leading-relaxed text-ink-muted">
              On the WhatsApp Business API, your{" "}
              <strong className="text-ink">messaging limit</strong> is the most{" "}
              <strong className="text-ink">unique people</strong> you can
              deliver messages to outside a customer service window in a moving
              24 hours. A new business portfolio starts at{" "}
              <strong className="text-ink">250</strong>. Verifying the business
              is the usual way to{" "}
              <strong className="text-ink">2,000</strong>; after that it climbs
              by itself to 10,000, 100,000 and unlimited.
            </p>
            <p className="mt-4 leading-relaxed text-ink-muted">
              Two details change how you plan. Replies to customers who
              messaged you do not count at all. And the limit belongs to your
              whole business portfolio, shared by every number in it — not to
              each number.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">
              What counts, and what doesn&rsquo;t
            </h2>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-line">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-line bg-surface-2">
                  <tr>
                    <th className="px-4 py-3 font-semibold">You send</th>
                    <th className="px-4 py-3 font-semibold">Counts?</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {COUNTS.map((c) => (
                    <tr key={c.what}>
                      <th
                        scope="row"
                        className="px-4 py-3 align-top font-medium text-ink"
                      >
                        {c.what}
                      </th>
                      <td className="px-4 py-3 align-top text-ink-muted">
                        {c.counts}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 leading-relaxed text-ink-muted">
              A customer service window opens when a customer messages you and
              lasts 24 hours. Inside it you can reply freely; outside it, only
              an approved template can start the conversation again — and that
              is what the limit is about.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">The levels</h2>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-line">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-line bg-surface-2">
                  <tr>
                    <th className="px-4 py-3 font-semibold">People / 24 hours</th>
                    <th className="px-4 py-3 font-semibold">How you get there</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {TIERS.map((t) => (
                    <tr key={t.tier}>
                      <th
                        scope="row"
                        className="px-4 py-3 align-top font-medium text-ink"
                      >
                        {t.tier}
                      </th>
                      <td className="px-4 py-3 align-top text-ink-muted">
                        {t.how}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 leading-relaxed text-ink-muted">
              Above 2,000 there is nothing to apply for. Meta may raise the limit by
              itself, and it looks at two things in particular: the quality of your
              messages, and how much of your current limit you use. The second is
              the one people miss. A business that sends to 100 people a day gives
              Meta no reason to raise a limit of 2,000.
            </p>
            <p className="mt-4 leading-relaxed text-ink-muted">
              Until December 2026 Meta published an exact rule for this: half of
              the limit used in seven days. That rule is no longer on its page.
              Requirements now differ from one business to another, and yours are
              listed in WhatsApp Manager, in the Messaging limits tab.
            </p>
            <LimitLadder />
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">
              Shared by every number you own
            </h2>
            <p className="mt-4 leading-relaxed text-ink-muted">
              Meta sets the limit for the{" "}
              <strong className="text-ink">business portfolio</strong>, and
              every WhatsApp number in that portfolio draws from it. One number
              running a big campaign can use up the day&rsquo;s allowance for
              all the others. Adding a number adds a sender, not capacity —
              plan campaigns across numbers as one budget.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">
              Quality is what keeps it moving
            </h2>
            <p className="mt-4 leading-relaxed text-ink-muted">
              Every step above 2,000 needs your messages to stay high quality.
              Meta rates each template: one that draws negative feedback from
              several people, or few reads, turns yellow or red, and Meta says
              those{" "}
              <strong className="text-ink">may soon be paused or disabled</strong>.
              The habits that protect it are dull and they work: message people
              who asked to hear from you, make stopping easy, and send less
              often than you are tempted to.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">
              Other limits that get mistaken for this one
            </h2>
            <ul className="mt-4 space-y-3 leading-relaxed text-ink-muted">
              {OTHER_LIMITS.map((o) => (
                <li key={o.name}>
                  <strong className="text-ink">{o.name}.</strong> {o.body}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">
              Checking your limit
            </h2>
            <p className="mt-4 leading-relaxed text-ink-muted">
              In <strong className="text-ink">WhatsApp Manager</strong>, open{" "}
              <span className="text-ink">Account tools → Messaging limits</span>.
              In hashChat, the same number is on{" "}
              <span className="text-ink">Settings → WhatsApp</span>, in the{" "}
              <span className="text-ink">Meta usage</span> card, as the daily
              limit for new chats — read live from Meta.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">
              Questions people ask
            </h2>
            <div className="mt-6 divide-y divide-line rounded-2xl border border-line bg-surface/60">
              {FAQ.map((f) => (
                <details key={f.q} className="group px-6 py-5">
                  <summary className="cursor-pointer font-medium [&::-webkit-details-marker]:hidden">
                    {f.q}
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {f.a}
                  </p>
                </details>
              ))}
            </div>
          </section>

          <GuideEnd slug="whatsapp-business-api-messaging-limits" />

          <section>
            <h2 className="font-display text-2xl font-bold">Read next</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <Link
                href="/how-to-send-whatsapp-broadcast-pakistan"
                className="rounded-2xl border border-line bg-surface/60 p-5 transition hover:border-brand-sky"
              >
                <p className="font-medium text-ink">How do I send a broadcast?</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  Templates, approval, and why most broadcasts reach almost
                  nobody.
                </p>
              </Link>
              <Link
                href="/whatsapp-business-api-pricing-pakistan"
                className="rounded-2xl border border-line bg-surface/60 p-5 transition hover:border-brand-sky"
              >
                <p className="font-medium text-ink">What does each message cost?</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  Meta&rsquo;s per-message rates in Pakistan, and which are
                  free.
                </p>
              </Link>
              <Link
                href="/whatsapp-green-tick-verification-pakistan"
                className="rounded-2xl border border-line bg-surface/60 p-5 transition hover:border-brand-sky"
              >
                <p className="font-medium text-ink">Verification vs the tick</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  Business Verification raises your limit; the badge is
                  something else.
                </p>
              </Link>
            </div>
          </section>

          <section className="rounded-2xl border border-line bg-surface/60 p-7">
            <h2 className="font-display text-xl font-bold">
              Where hashChat fits
            </h2>
            <p className="mt-3 leading-relaxed text-ink-muted">
              hashChat shows your daily limit next to what Meta has counted
              and charged this month, and warns you on every page when Meta
              reports a problem with the account — a payment method, a ban, a
              broken connection. Broadcasts go out as approved templates, with
              delivery, read and reply tracking for each one.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={`${site.appUrl}/signup`}
                className="brand-gradient rounded-xl px-5 py-3 text-center text-sm font-semibold text-white"
              >
                Create account
              </a>
              <a
                href={waLink(
                  "Assalam o alaikum — meri messaging limit kitni hai aur yeh kaise barhegi?",
                )}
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
