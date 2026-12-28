import type { Metadata } from "next";
import Link from "next/link";

import { GuideByline, GuideEnd, SetupVideo } from "@/components/guide-parts";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { coexistence, founder, metaLimits, plans, SETUP_FEE, site, waLink } from "@/lib/content";
import { guides } from "@/lib/guides";

/**
 * The page for "WhatsApp API Pakistan" / "WhatsApp Business API Pakistan":
 * what it is, what you need, what it costs, how long it takes. Page one
 * for these queries is vendor "best providers" and "pricing" articles,
 * several quoting rates Meta changed on 1 October 2026; this one is
 * current and says where each fact comes from (checked 23–28 Nov 2026):
 *   - rates: Meta's Pakistan rate card (marketing $0.0473, utility,
 *     authentication and service $0.015; ~PKR 279 per USD) — the same
 *     ~PKR 13.20 / ~PKR 4.19 the pricing guide uses
 *   - free replies: "For each business phone number, Meta provides 1,000
 *     free service messages per month"; "Meta does not charge for
 *     messages from users to businesses" (pricing page)
 *   - number rules: "be owned by you", "have a country and area code",
 *     "be able to receive voice calls or SMS"; "Numbers already in use
 *     with WhatsApp cannot be registered unless they are deleted first";
 *     a banned number "must be unbanned via the appeal process first"
 *     (business-phone-numbers/phone-numbers)
 *   - limits: metaLimits in content.ts (messaging-limits page)
 * hashChat's side (plans, setup fee, coexistence on Pro/Business, the
 * connect flow) is the product's own.
 */

const SLUG = "whatsapp-business-api-pakistan";
const PAGE_URL = `${site.url}/${SLUG}`;
/** First live / last real change to what the page says — src/lib/guides.ts. */
const { published: PUBLISHED, updated: UPDATED } = guides[SLUG];

export const metadata: Metadata = {
  title: "WhatsApp Business API in Pakistan (2026)",
  description:
    "How to get the WhatsApp Business API in Pakistan: what you need, Meta's 2026 rates in rupees, the free 1,000 replies, and setup in about ten minutes.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "article",
    url: PAGE_URL,
    title: "WhatsApp Business API in Pakistan (2026)",
    description:
      "What you need, Meta's 2026 rates in rupees, the free replies, and how long setup takes.",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
};

const NEEDS = [
  {
    what: "A Facebook account",
    detail: "The one you use to manage your business on Meta. Signup runs through it.",
  },
  {
    what: "A Meta business portfolio",
    detail:
      "Use the one you have, or create one during signup. A new portfolio asks for your business website or a profile page such as your Facebook Page.",
  },
  {
    what: "A phone number you own",
    detail:
      "With the country code (+92), able to receive an SMS or a call to verify it. Short codes do not work. A number already on WhatsApp has to be deleted from WhatsApp first — unless you keep it in the WhatsApp Business app with coexistence.",
  },
  {
    what: "A display name",
    detail: "The business name customers see. Meta reviews it.",
  },
  {
    what: "A payment card on your Meta account",
    detail:
      "Meta bills messages to it directly. Without one, templates and broadcasts do not go out, and replies stop after the free 1,000 of the month.",
  },
] as const;

const RATES = [
  { kind: "Marketing template (offers, broadcasts)", price: "~PKR 13.20 each", note: "Charged from the first message" },
  { kind: "Utility template (orders, reminders)", price: "~PKR 4.19 each", note: "Charged from the first message" },
  { kind: "Authentication template (OTP codes)", price: "~PKR 4.19 each", note: "Charged from the first message" },
  { kind: "Your replies within 24 hours", price: "First 1,000 a month free", note: "Per number; then ~PKR 4.19 each" },
  { kind: "Replies to people from your click-to-WhatsApp ads", price: "Free", note: "While Meta's free entry point window is open" },
  { kind: "Messages customers send you", price: "Free", note: "Always" },
] as const;

const FAQ = [
  {
    q: "Can I get the WhatsApp Business API in Pakistan?",
    a: "Yes. Pakistani businesses connect their own number to Meta's WhatsApp Business Platform through a platform that offers Meta's signup. You need a Facebook account, a Meta business portfolio, a phone number you own that can receive an SMS or call, a display name, and a payment card on your Meta account for paid messages.",
  },
  {
    q: "How much does the WhatsApp Business API cost in Pakistan?",
    a: "Two bills. Meta charges per message: about PKR 13.20 for a marketing template and about PKR 4.19 for a utility or authentication template. Your replies within 24 hours of a customer's message are free for the first 1,000 a month on each number, then about PKR 4.19 each, and messages customers send you are never charged. The platform you use charges its own subscription — on hashChat from PKR 2,000 a month.",
  },
  {
    q: "Do I need business verification to start?",
    a: `No. You can start without it, at ${metaLimits.unverified} people a day for messages you start yourself. Verifying your business with Meta raises that to ${metaLimits.verified.toLocaleString("en")}, and it climbs further on its own after that.`,
  },
  {
    q: "Can I use my current WhatsApp number?",
    a: "If it is on the WhatsApp Business app, yes — with coexistence you connect it and keep using the app on your phone (hashChat Pro and Business plans). Otherwise the number has to be deleted from WhatsApp before Meta will register it on the API. A banned number has to be unbanned through WhatsApp's appeal first.",
  },
  {
    q: "How long does setup take?",
    a: "Connecting a number takes about ten minutes through Meta's own signup window: log in with Facebook, pick or create your business portfolio, enter the number and the code Meta sends, and set your display name. Business verification, if you do it, is separate and takes longer.",
  },
  {
    q: "Will the API stop my number from being banned?",
    a: "No one can promise that. The API is the channel Meta built for business messaging, so normal business volume is expected there, but Meta still enforces its policies on it — with warnings, then sending restrictions, and in the end a disabled account.",
  },
] as const;

export default function WhatsAppApiPakistanPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${PAGE_URL}/#article`,
        headline: "WhatsApp Business API in Pakistan: what you need, what it costs, how long it takes",
        description:
          "How Pakistani businesses get the WhatsApp Business API, Meta's 2026 rates in rupees, the free monthly replies, and setup time.",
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
        about: { "@type": "Country", name: "Pakistan" },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${PAGE_URL}/#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "hashChat", item: site.url },
          { "@type": "ListItem", position: 2, name: "WhatsApp Business API in Pakistan", item: PAGE_URL },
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
          WhatsApp Business API in Pakistan
        </h1>

        <p className="mt-5 text-lg leading-relaxed text-ink-muted">
          What you need, what Meta charges in rupees since October 2026, and
          how long it takes to get a Pakistani number on the API.
        </p>

        <GuideByline slug="whatsapp-business-api-pakistan" />

        <div className="prose-invert mt-12 space-y-12">
          <section>
            <h2 className="font-display text-2xl font-bold">The short answer</h2>
            <p className="mt-4 leading-relaxed text-ink-muted">
              Any Pakistani business can use the{" "}
              <strong className="text-ink">WhatsApp Business API</strong>: you
              connect your own number to Meta&rsquo;s WhatsApp Business Platform
              through a platform like hashChat, and your team answers customers
              from a shared inbox instead of one phone.
            </p>
            <p className="mt-4 leading-relaxed text-ink-muted">
              You need a Facebook account, a Meta business portfolio, a number
              you own that can receive an SMS or call, and a payment card on
              your Meta account. Connecting takes about{" "}
              <strong className="text-ink">ten minutes</strong>. Meta then bills
              per message — about{" "}
              <strong className="text-ink">PKR 13.20</strong> for a marketing
              template, <strong className="text-ink">PKR 4.19</strong> for a
              utility one — while your first{" "}
              <strong className="text-ink">1,000 replies a month</strong> on each
              number are free and messages customers send you never cost
              anything.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">What you need</h2>
            <ul className="mt-6 space-y-4">
              {NEEDS.map((n) => (
                <li key={n.what} className="rounded-2xl border border-line bg-surface/60 p-5">
                  <p className="font-medium text-ink">{n.what}</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-muted">{n.detail}</p>
                </li>
              ))}
            </ul>
            <p className="mt-4 leading-relaxed text-ink-muted">
              Business verification is not on the list: you can start without
              it, at {metaLimits.unverified} people a day for chats you start
              yourself. Verifying raises that to{" "}
              {metaLimits.verified.toLocaleString("en")} —{" "}
              <Link
                href="/whatsapp-business-api-messaging-limits"
                className="text-brand-sky hover:underline"
              >
                how the limit works
              </Link>
              .
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">What Meta charges in Pakistan</h2>
            <p className="mt-4 leading-relaxed text-ink-muted">
              Meta bills each delivered message to your own card, in US dollars;
              these are its Pakistan rates since 1 October 2026, in rupees at
              about PKR 279 to the dollar.
            </p>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-line">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-line bg-surface-2">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Message</th>
                    <th className="px-4 py-3 font-semibold">Meta charges</th>
                    <th className="px-4 py-3 font-semibold">Note</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {RATES.map((r) => (
                    <tr key={r.kind}>
                      <th scope="row" className="px-4 py-3 align-top font-medium text-ink">
                        {r.kind}
                      </th>
                      <td className="px-4 py-3 align-top text-ink-muted">{r.price}</td>
                      <td className="px-4 py-3 align-top text-ink-muted">{r.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 leading-relaxed text-ink-muted">
              The platform is the second bill. On hashChat that is PKR{" "}
              {plans.map((p) => p.price.toLocaleString("en-PK")).join(", ")} a
              month for the three plans, plus a one-time setup fee of PKR{" "}
              {SETUP_FEE.toLocaleString("en-PK")}, with nothing added to
              Meta&rsquo;s rates. The{" "}
              <Link
                href="/whatsapp-business-api-pricing-pakistan"
                className="text-brand-sky hover:underline"
              >
                pricing guide
              </Link>{" "}
              works through both bills with an example.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">How setup works</h2>
            <ol className="mt-4 space-y-3 leading-relaxed text-ink-muted">
              <li>
                <strong className="text-ink">1. Create your hashChat account</strong>{" "}
                — with your email or Google.
              </li>
              <li>
                <strong className="text-ink">2. Open Settings → WhatsApp and connect.</strong>{" "}
                Meta&rsquo;s own signup window opens; log in with Facebook.
              </li>
              <li>
                <strong className="text-ink">3. Choose your business portfolio and number.</strong>{" "}
                Enter the code Meta sends by SMS or call, and set your display
                name.
              </li>
              <li>
                <strong className="text-ink">4. Start answering.</strong> Chats
                arrive in the shared inbox; invite your team, and add a card on
                your Meta account before sending templates.
              </li>
            </ol>
            <p className="mt-4 leading-relaxed text-ink-muted">
              Already on the WhatsApp Business app? Choose{" "}
              <span className="text-ink">{coexistence.connectLabel}</span> instead
              and keep the app —{" "}
              <Link
                href="/whatsapp-coexistence-keep-business-app"
                className="text-brand-sky hover:underline"
              >
                what changes with coexistence
              </Link>
              . Both ways are shown step by step in the{" "}
              <Link href="/#videos" className="text-brand-sky hover:underline">
                setup videos
              </Link>
              .
            </p>
            <SetupVideo name="newNumber" label="Connecting a new WhatsApp number to the API, step by step" caption="The whole setup with a new number, in under a minute and a half." />
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">Mistakes that cost Pakistani businesses</h2>
            <ul className="mt-4 space-y-3 leading-relaxed text-ink-muted">
              <li>
                <strong className="text-ink">Paying for a &ldquo;green tick&rdquo;.</strong>{" "}
                Nobody can sell or guarantee it, and you do not need it for the
                API.{" "}
                <Link href="/whatsapp-green-tick-verification-pakistan" className="text-brand-sky hover:underline">
                  What the badge takes
                </Link>
                .
              </li>
              <li>
                <strong className="text-ink">Believing an &ldquo;anti-ban&rdquo; promise.</strong>{" "}
                Meta enforces its policies on the API too.{" "}
                <Link href="/whatsapp-number-banned" className="text-brand-sky hover:underline">
                  How bans and appeals work
                </Link>
                .
              </li>
              <li>
                <strong className="text-ink">Broadcasting to bought lists.</strong>{" "}
                Blocks and reports drag your quality down, and with it your
                templates and your daily limit.
              </li>
              <li>
                <strong className="text-ink">Forgetting the card.</strong>{" "}
                Without a payment method on your Meta account, templates do not
                go out and replies stop after the free 1,000.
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

          <GuideEnd slug="whatsapp-business-api-pakistan" />

          <section>
            <h2 className="font-display text-2xl font-bold">Read next</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <Link
                href="/whatsapp-business-api-pricing-pakistan"
                className="rounded-2xl border border-line bg-surface/60 p-5 transition hover:border-brand-sky"
              >
                <p className="font-medium text-ink">The full cost</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  Meta&rsquo;s rates and the platform&rsquo;s, with a worked example.
                </p>
              </Link>
              <Link
                href="/whatsapp-business-api-vs-business-app"
                className="rounded-2xl border border-line bg-surface/60 p-5 transition hover:border-brand-sky"
              >
                <p className="font-medium text-ink">Do I need the API?</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  Where the free app stops being enough.
                </p>
              </Link>
              <Link
                href="/whatsapp-number-banned"
                className="rounded-2xl border border-line bg-surface/60 p-5 transition hover:border-brand-sky"
              >
                <p className="font-medium text-ink">Number banned?</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  Why it happens, and how to appeal.
                </p>
              </Link>
            </div>
          </section>

          <section className="rounded-2xl border border-line bg-surface/60 p-7">
            <h2 className="font-display text-xl font-bold">Where hashChat fits</h2>
            <p className="mt-3 leading-relaxed text-ink-muted">
              hashChat is a shared WhatsApp inbox built in Lahore for Pakistani
              businesses: your own number on Meta&rsquo;s API, your team on
              their own logins, with contacts, pipelines, broadcasts and an
              Android app. Meta bills you directly, with nothing added on top.
              From PKR {plans[0].price.toLocaleString("en-PK")} a month.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={`${site.appUrl}/signup`}
                className="brand-gradient rounded-xl px-5 py-3 text-center text-sm font-semibold text-white"
              >
                Create account
              </a>
              <a
                href={waLink("Assalam o alaikum — mujhe WhatsApp Business API chahiye. Kaise shuru karein?")}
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
