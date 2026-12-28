import type { Metadata } from "next";
import Link from "next/link";

import { AppShots, GuideByline, GuideEnd } from "@/components/guide-parts";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { founder, plans, site, waLink } from "@/lib/content";
import { guides } from "@/lib/guides";

/**
 * "Can my whole team use one WhatsApp number?" — the question behind most
 * of the searches that end with a shared inbox.
 *
 * The honest answer starts with what the free app already does, because
 * for two or three people it may be enough. Every fact about the app is
 * WhatsApp's own (checked 23 Nov 2026):
 *   - linked devices, up to 4 plus the phone; log out after 14 days of the
 *     phone unused; unlinked after 30 days inactive:
 *     https://faq.whatsapp.com/647349420360876
 *   - multi-agent (link more devices, assign chats to agents; "may not be
 *     available for you yet"): https://faq.whatsapp.com/395911122612120
 * Nothing here says how many devices a paid WhatsApp plan adds: the pages
 * read did not state it.
 */

const SLUG = "whatsapp-shared-inbox-multiple-users";
const PAGE_URL = `${site.url}/${SLUG}`;
/** First live / last real change to what the page says — src/lib/guides.ts. */
const { published: PUBLISHED, updated: UPDATED } = guides[SLUG];

export const metadata: Metadata = {
  // Root template appends " — hashChat"; this side stays under ~49.
  title: "One WhatsApp Number, Several People",
  description:
    "Can a whole team share one WhatsApp Business number? What the free app's linked devices allow, where they stop, and what a shared inbox adds.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "article",
    url: PAGE_URL,
    title: "One WhatsApp number, several people",
    description:
      "What linked devices allow, where they stop, and what a shared inbox adds.",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
};

const COMPARISON = [
  {
    row: "How many people",
    app: "The phone plus up to 4 linked devices",
    inbox: "As many as your plan allows, each on their own login",
  },
  {
    row: "Who is signed in",
    app: "Everyone is the same WhatsApp account",
    inbox: "Each person has their own name, login and role",
  },
  {
    row: "Who handles which chat",
    app: "Agreed out loud — or WhatsApp's multi-agent, where available",
    inbox: "Chats are assigned, and everyone sees who has which",
  },
  {
    row: "When someone leaves",
    app: "Unlink their device from the phone",
    inbox: "Remove their login; the chats stay with the business",
  },
  {
    row: "What it depends on",
    app: "The main phone: unused for 14 days, linked devices log out",
    inbox: "Nothing on anyone's phone; it runs on the API",
  },
  {
    row: "Cost",
    app: "Free",
    inbox: "Meta's per-message rates plus a platform plan",
  },
] as const;

const FAQ = [
  {
    q: "How many people can use one WhatsApp Business number?",
    a: "In the free WhatsApp Business app, the phone plus up to four linked devices, such as WhatsApp Web on a computer — all signed in as the same account. WhatsApp also has a multi-agent feature that links more devices and lets you assign chats to agents, though it says it may not be available to every business yet. On the WhatsApp Business API there is no device count: a shared inbox gives each teammate their own login, as many as the platform plan allows.",
  },
  {
    q: "Can each employee have their own login on the WhatsApp Business app?",
    a: "No. A linked device is the same WhatsApp account as the phone, not a separate user, so everyone works as the business. Each person having their own login, role and history of what they answered is what a shared inbox on the API adds.",
  },
  {
    q: "Why do my linked devices keep logging out?",
    a: "WhatsApp logs linked devices out when the main phone has not been used for more than 14 days, and unlinks a device after 30 days of inactivity. A business whose phone sits in a drawer loses its linked devices this way.",
  },
  {
    q: "What happens to the chats when an employee leaves?",
    a: "With linked devices, you unlink their device from the main phone; until you do, they still have the account. In a shared inbox you remove their login, and the conversations they handled stay with the business.",
  },
  {
    q: "Do I have to stop using the WhatsApp Business app to get a shared inbox?",
    a: "Not with coexistence. On hashChat's Pro and Business plans you can connect the number you already use in the WhatsApp Business app and keep the app working on your phone, while the team answers from hashChat.",
  },
] as const;

export default function SharedInboxPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${PAGE_URL}/#article`,
        headline: "Several people on one WhatsApp number",
        description:
          "What the WhatsApp Business app's linked devices allow, where they stop, and what a shared inbox on the API adds.",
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
            name: "One number, several people",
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
          Several people on one WhatsApp number
        </h1>

        <p className="mt-5 text-lg leading-relaxed text-ink-muted">
          The free app goes further than most people think, and stops sooner
          than they hope. Here is where the line is, and what is on the other
          side of it.
        </p>

        <GuideByline slug="whatsapp-shared-inbox-multiple-users" />

        <div className="prose-invert mt-12 space-y-12">
          <section>
            <h2 className="font-display text-2xl font-bold">
              The short answer
            </h2>
            <p className="mt-4 leading-relaxed text-ink-muted">
              The free{" "}
              <strong className="text-ink">WhatsApp Business app</strong> lets
              the main phone and up to{" "}
              <strong className="text-ink">four linked devices</strong> use the
              same number at once — WhatsApp Web on the office computer, for
              example. For two or three people who sit together, that can be
              enough.
            </p>
            <p className="mt-4 leading-relaxed text-ink-muted">
              It stops being enough when you need to know who is handling which
              customer, when people come and go, or when the team outgrows four
              screens. Every linked device is the same account, not a separate
              person. A{" "}
              <strong className="text-ink">shared inbox</strong> on the WhatsApp
              Business API gives each teammate their own login, assigns chats
              to them, and keeps working whatever happens to one phone.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">
              What the free app already does
            </h2>
            <p className="mt-4 leading-relaxed text-ink-muted">
              Linked devices are WhatsApp&rsquo;s answer to &ldquo;my team needs
              this number too&rdquo;. You scan a QR code from the main phone,
              and the computer or second device shows the same chats and can
              reply. Up to four can be linked at a time, alongside the phone.
            </p>
            <p className="mt-4 leading-relaxed text-ink-muted">
              WhatsApp also describes a{" "}
              <strong className="text-ink">multi-agent</strong> feature for the
              Business app: more linked devices, and chats assigned to
              individual agents. It says the feature may not be available to
              every business yet, so check the app on your own phone before you
              plan around it.
            </p>
            <p className="mt-4 leading-relaxed text-ink-muted">
              Two rules catch businesses out. Linked devices log out when the
              main phone has not been used for more than{" "}
              <strong className="text-ink">14 days</strong>, and a device is
              unlinked after <strong className="text-ink">30 days</strong> of
              inactivity. The phone that registered the number is the
              account; everything else hangs off it.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">
              Where it stops
            </h2>
            <ul className="mt-4 space-y-3 leading-relaxed text-ink-muted">
              <li>
                <strong className="text-ink">Nobody is anybody.</strong> Every
                linked device signs in as the business. There is no login per
                person, and no way to take one person&rsquo;s access away
                without unlinking their whole device.
              </li>
              <li>
                <strong className="text-ink">Two people answer the same customer.</strong>{" "}
                Without assignment, the morning rush means duplicate replies on
                one chat and silence on another.
              </li>
              <li>
                <strong className="text-ink">Leaving is manual.</strong> An
                employee who goes keeps the account until someone remembers to
                unlink their device.
              </li>
              <li>
                <strong className="text-ink">The phone is a single point of failure.</strong>{" "}
                Lose it, leave it unused, or let it be wiped, and the linked
                devices go with it.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">
              Side by side
            </h2>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-line">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-line bg-surface-2">
                  <tr>
                    <th className="px-4 py-3 font-semibold" />
                    <th className="px-4 py-3 font-semibold">
                      Business app, linked devices
                    </th>
                    <th className="px-4 py-3 font-semibold">
                      Shared inbox on the API
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {COMPARISON.map((c) => (
                    <tr key={c.row}>
                      <th
                        scope="row"
                        className="px-4 py-3 align-top font-medium text-ink"
                      >
                        {c.row}
                      </th>
                      <td className="px-4 py-3 align-top text-ink-muted">
                        {c.app}
                      </td>
                      <td className="px-4 py-3 align-top text-ink-muted">
                        {c.inbox}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">
              What a shared inbox adds
            </h2>
            <p className="mt-4 leading-relaxed text-ink-muted">
              The WhatsApp Business API has no app of its own — the number is
              worked from a platform, and the platform is where the team
              lives. In a shared inbox:
            </p>
            <ul className="mt-4 space-y-3 leading-relaxed text-ink-muted">
              <li>
                <strong className="text-ink">Everyone has their own login</strong>{" "}
                and a role, so an agent can answer chats without being able to
                change settings or billing.
              </li>
              <li>
                <strong className="text-ink">Chats are assigned.</strong> Each
                conversation shows who has it, and unread and closed are shared
                states, not one person&rsquo;s memory.
              </li>
              <li>
                <strong className="text-ink">Each person can use their own phone</strong>{" "}
                through the platform&rsquo;s app, with their own notifications —
                not a borrowed screen.
              </li>
              <li>
                <strong className="text-ink">The history belongs to the business.</strong>{" "}
                When someone leaves, their login goes and the conversations
                stay.
              </li>
            </ul>
            <p className="mt-4 leading-relaxed text-ink-muted">
              The trade is cost: Meta charges per message on the API, and the
              platform charges a subscription. The{" "}
              <Link
                href="/whatsapp-business-api-pricing-pakistan"
                className="text-brand-sky hover:underline"
              >
                pricing guide
              </Link>{" "}
              has both halves for Pakistan.
            </p>
            <AppShots names={["inbox", "chat"]} caption="One number, as a team sees it in the hashChat Android app: every chat in one list, and the name of the person looking after each. The customers shown are made up." />
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">
              Keeping the app as well
            </h2>
            <p className="mt-4 leading-relaxed text-ink-muted">
              Moving to the API used to mean giving the app up. With what Meta
              calls <strong className="text-ink">coexistence</strong>, the
              number you already use in the WhatsApp Business app can connect
              to a shared inbox while the app keeps working on your phone. On
              hashChat that is part of the Pro and Business plans.{" "}
              <Link
                href="/whatsapp-coexistence-keep-business-app"
                className="text-brand-sky hover:underline"
              >
                What it changes, and how to connect
              </Link>
              .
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

          <GuideEnd slug="whatsapp-shared-inbox-multiple-users" />

          <section>
            <h2 className="font-display text-2xl font-bold">Read next</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <Link
                href="/whatsapp-business-api-vs-business-app"
                className="rounded-2xl border border-line bg-surface/60 p-5 transition hover:border-brand-sky"
              >
                <p className="font-medium text-ink">Do I need the API at all?</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  Where the free app stops being enough, and what switching
                  involves.
                </p>
              </Link>
              <Link
                href="/whatsapp-coexistence-keep-business-app"
                className="rounded-2xl border border-line bg-surface/60 p-5 transition hover:border-brand-sky"
              >
                <p className="font-medium text-ink">Can I keep the app?</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  Coexistence: one number in the app and the API at once.
                </p>
              </Link>
              <Link
                href="/whatsapp-business-api-pricing-pakistan"
                className="rounded-2xl border border-line bg-surface/60 p-5 transition hover:border-brand-sky"
              >
                <p className="font-medium text-ink">What does it cost?</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  Meta&rsquo;s per-message rates in Pakistan, and what
                  platforms add on top.
                </p>
              </Link>
            </div>
          </section>

          <section className="rounded-2xl border border-line bg-surface/60 p-7">
            <h2 className="font-display text-xl font-bold">
              Where hashChat fits
            </h2>
            <p className="mt-3 leading-relaxed text-ink-muted">
              hashChat is a shared inbox for one WhatsApp number: every
              teammate on their own login with a role — owner, admin, agent or
              viewer — chats assigned between them, and an Android app for
              each person. It connects to your own WhatsApp Business account,
              so the number stays yours. From PKR{" "}
              {plans[0].price.toLocaleString("en-PK")} a month for{" "}
              {plans[0].members} team members.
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
                  "Assalam o alaikum — meri team ek hi WhatsApp number par kaam karna chahti hai. Kaise hoga?",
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
