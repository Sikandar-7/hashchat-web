import type { Metadata } from "next";
import Link from "next/link";

import { CoexistenceFigure } from "@/components/guide-figures";
import { GuideByline, GuideEnd, SetupVideo } from "@/components/guide-parts";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { coexistence, founder, site, waLink } from "@/lib/content";
import { guides } from "@/lib/guides";

/**
 * Coexistence in depth: one number in the WhatsApp Business app and on
 * the Cloud API at once.
 *
 * The API-vs-app guide has a section on it for the decision; this page is
 * the "what actually happens" for someone who has decided. Meta's facts
 * come from its own page (read 23 Nov 2026):
 * https://developers.facebook.com/documentation/business-messaging/whatsapp/embedded-signup/onboarding-business-app-users
 *   - app 2.24.17 or higher; history "in sync" between both
 *   - "All chat messages in the most recent 6 months can be synchronized";
 *     contacts with a WhatsApp number sync; group chats do not
 *   - feature table: disappearing / view once / live location off for 1:1
 *     chats; broadcast lists disabled, no new ones; edit and revoke now
 *     supported; calls and groups no change (not on the Cloud API)
 *   - companions unlinked at onboarding, re-link up to four; WhatsApp for
 *     Windows and WearOS not supported
 *   - fixed throughput of 20 messages per second
 *   - app messages stay free; Cloud API messages follow Cloud API pricing
 * hashChat's side (plans, the button, old media as labels, history once at
 * connect) is the product's own, seen working live; add nothing about
 * coexistence that has not been.
 */

const SLUG = "whatsapp-coexistence-keep-business-app";
const PAGE_URL = `${site.url}/${SLUG}`;
/** First live / last real change to what the page says — src/lib/guides.ts. */
const { published: PUBLISHED, updated: UPDATED } = guides[SLUG];

export const metadata: Metadata = {
  title: "Keep the WhatsApp Business App on the API",
  description:
    "Meta's coexistence puts one number in the WhatsApp Business app and the API at once. What syncs, what switches off in the app, and how to connect.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "article",
    url: PAGE_URL,
    title: "Keep the WhatsApp Business app on the API",
    description:
      "Coexistence: what syncs, what switches off in the app, and how to connect.",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
};

/** Meta's own feature table, in plain words. */
const CHANGES = [
  { feature: "One-to-one chats", after: "Keep working in the app. Editing and deleting a sent message now works too." },
  { feature: "Broadcast lists", after: "Switched off. You can't make new ones in the app." },
  { feature: "Disappearing messages", after: "Turned off for one-to-one chats." },
  { feature: "View once", after: "Turned off for one-to-one chats." },
  { feature: "Live location", after: "Turned off for one-to-one chats." },
  { feature: "Voice and video calls", after: "No change — they stay in the app." },
  { feature: "Group chats", after: "No change — they stay in the app and are not synced." },
  {
    feature: "Linked devices",
    after: "Unlinked once, then link them again (up to four). WhatsApp for Windows and WearOS can't be linked.",
  },
] as const;

const FAQ = [
  {
    q: "Can I use the same WhatsApp number on the Business app and the API?",
    a: "Yes. Meta calls it coexistence: the number you use in the WhatsApp Business app connects to the WhatsApp Business API, you keep sending one-to-one messages from the app, and WhatsApp keeps the history in sync between the two. On hashChat it is part of the Pro and Business plans.",
  },
  {
    q: "Will the WhatsApp Business app stop working?",
    a: "No. One-to-one chats keep working on your phone. What changes is the app's broadcast lists, which switch off, and disappearing, view-once and live location messages, which turn off for one-to-one chats. Calls and group chats carry on as before.",
  },
  {
    q: "Do my old chats come across?",
    a: `Meta syncs up to the last ${coexistence.historyMonths} months of one-to-one chats, and contacts that have WhatsApp. In hashChat they arrive once, when you connect, under the names saved in your phone's contacts. Old photos, voice notes and files show as labels such as [photo], not as the files. Group chats are not synced.`,
  },
  {
    q: "Are messages from the app still free?",
    a: "Yes. Meta keeps messages sent from the WhatsApp Business app free. Messages sent through the API — from hashChat — follow Meta's normal per-message pricing.",
  },
  {
    q: "Can I still send broadcasts?",
    a: "Not from the app: its broadcast lists switch off. Broadcasts go out from hashChat instead, as Meta-approved templates, which also reach people who have not saved your number.",
  },
  {
    q: "What version of the app do I need?",
    a: `WhatsApp Business ${coexistence.minAppVersion} or newer. Update it from the Play Store or App Store before you connect.`,
  },
] as const;

export default function CoexistencePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${PAGE_URL}/#article`,
        headline: "Keeping the WhatsApp Business app on the API",
        description:
          "Meta's coexistence: one number in the WhatsApp Business app and on the API at once — what syncs, what switches off, and how to connect.",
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
            name: "Keep the Business app",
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
          Keeping the WhatsApp Business app on the API
        </h1>

        <p className="mt-5 text-lg leading-relaxed text-ink-muted">
          Moving to the API no longer means giving the app up. Here is what
          Meta&rsquo;s coexistence keeps, what it switches off, and what
          connecting actually looks like.
        </p>

        <GuideByline slug="whatsapp-coexistence-keep-business-app" />

        <div className="prose-invert mt-12 space-y-12">
          <section>
            <h2 className="font-display text-2xl font-bold">
              The short answer
            </h2>
            <p className="mt-4 leading-relaxed text-ink-muted">
              Yes, one number can be on both. Meta&rsquo;s{" "}
              <strong className="text-ink">coexistence</strong> connects the
              number you already use in the{" "}
              <strong className="text-ink">WhatsApp Business app</strong> to
              the WhatsApp Business API. You keep sending one-to-one messages
              from the app, your team answers from a shared inbox, and WhatsApp
              keeps the history in sync between the two.
            </p>
            <p className="mt-4 leading-relaxed text-ink-muted">
              The price of it is a handful of app features — broadcast lists
              first among them — and a few conditions from Meta. If those are
              fine for you, there is no SIM to change and nothing to
              uninstall.
            </p>
            <CoexistenceFigure />
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">
              What changes in the app
            </h2>
            <p className="mt-4 leading-relaxed text-ink-muted">
              This is Meta&rsquo;s own list of what happens to the app once the
              number is connected:
            </p>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-line">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-line bg-surface-2">
                  <tr>
                    <th className="px-4 py-3 font-semibold">In the app</th>
                    <th className="px-4 py-3 font-semibold">After connecting</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {CHANGES.map((c) => (
                    <tr key={c.feature}>
                      <th
                        scope="row"
                        className="px-4 py-3 align-top font-medium text-ink"
                      >
                        {c.feature}
                      </th>
                      <td className="px-4 py-3 align-top text-ink-muted">
                        {c.after}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 leading-relaxed text-ink-muted">
              The broadcast lists are the one to plan for. If you rely on them
              today, your broadcasts move to the API as Meta-approved
              templates — which, unlike the app&rsquo;s lists, also reach
              people who never saved your number. The{" "}
              <Link
                href="/how-to-send-whatsapp-broadcast-pakistan"
                className="text-brand-sky hover:underline"
              >
                broadcast guide
              </Link>{" "}
              covers how that works.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">
              What comes across
            </h2>
            <ul className="mt-4 space-y-3 leading-relaxed text-ink-muted">
              <li>
                <strong className="text-ink">Past chats.</strong> Up to the
                last {coexistence.historyMonths} months of one-to-one chats. In
                hashChat they arrive once, when you connect. Old photos, voice
                notes and files show as labels such as [photo], not the files.
              </li>
              <li>
                <strong className="text-ink">Contacts.</strong> Contacts that
                have WhatsApp, under the names saved in your phone.
              </li>
              <li>
                <strong className="text-ink">Not group chats.</strong> They
                stay in the app only.
              </li>
              <li>
                <strong className="text-ink">From then on, both ways.</strong>{" "}
                What you send from the app and what the team sends from the
                inbox are one conversation, not two.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">
              Before you connect
            </h2>
            <ul className="mt-4 space-y-3 leading-relaxed text-ink-muted">
              <li>
                <strong className="text-ink">App version.</strong> WhatsApp
                Business {coexistence.minAppVersion} or newer.
              </li>
              <li>
                <strong className="text-ink">The right platform.</strong>{" "}
                Coexistence is switched on through a Meta partner&rsquo;s
                signup; not every WhatsApp platform offers it.
              </li>
              <li>
                <strong className="text-ink">Speed.</strong> A number on both
                is held to a fixed 20 messages a second — plenty for a team
                inbox, worth knowing for very large sends.
              </li>
              <li>
                <strong className="text-ink">Cost.</strong> Messages sent from
                the app stay free. Messages sent through the API follow
                Meta&rsquo;s per-message pricing — see the{" "}
                <Link
                  href="/whatsapp-business-api-pricing-pakistan"
                  className="text-brand-sky hover:underline"
                >
                  pricing guide
                </Link>
                .
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">
              Connecting on hashChat
            </h2>
            <ol className="mt-4 space-y-3 leading-relaxed text-ink-muted">
              <li>
                <strong className="text-ink">1.</strong> In hashChat, open{" "}
                <span className="text-ink">{coexistence.settingsPath}</span>{" "}
                and choose{" "}
                <span className="text-ink">{coexistence.connectLabel}</span>.
              </li>
              <li>
                <strong className="text-ink">2.</strong> Log in with Facebook
                and enter the number.
              </li>
              <li>
                <strong className="text-ink">3.</strong> Scan the QR code with
                the WhatsApp Business app on your phone, and keep the app open
                while your chats sync.
              </li>
              <li>
                <strong className="text-ink">4.</strong> Link WhatsApp Web or
                any other device again, from the app.
              </li>
            </ol>
            <p className="mt-4 leading-relaxed text-ink-muted">
              Coexistence is on hashChat&rsquo;s Pro and Business plans.
            </p>
            <SetupVideo name="businessApp" label="Connecting a WhatsApp Business app number to hashChat, step by step" caption="The same steps on video, with a number that is already on the WhatsApp Business app." />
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

          <GuideEnd slug="whatsapp-coexistence-keep-business-app" />

          <section>
            <h2 className="font-display text-2xl font-bold">Read next</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <Link
                href="/whatsapp-shared-inbox-multiple-users"
                className="rounded-2xl border border-line bg-surface/60 p-5 transition hover:border-brand-sky"
              >
                <p className="font-medium text-ink">Several people, one number</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  What linked devices allow, and what a shared inbox adds.
                </p>
              </Link>
              <Link
                href="/whatsapp-business-api-vs-business-app"
                className="rounded-2xl border border-line bg-surface/60 p-5 transition hover:border-brand-sky"
              >
                <p className="font-medium text-ink">API or the app?</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  Where the free app stops being enough, side by side.
                </p>
              </Link>
              <Link
                href="/whatsapp-business-api-messaging-limits"
                className="rounded-2xl border border-line bg-surface/60 p-5 transition hover:border-brand-sky"
              >
                <p className="font-medium text-ink">How many can I message?</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  Meta&rsquo;s daily messaging limits, and how they rise.
                </p>
              </Link>
            </div>
          </section>

          <section className="rounded-2xl border border-line bg-surface/60 p-7">
            <h2 className="font-display text-xl font-bold">
              Where hashChat fits
            </h2>
            <p className="mt-3 leading-relaxed text-ink-muted">
              hashChat is the shared inbox on the other side of coexistence:
              your team answers the number from their own logins — on the web
              or the Android app — while you keep the WhatsApp Business app on
              your phone. It connects to your own WhatsApp Business account,
              so the number stays yours.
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
                  "Assalam o alaikum — apni WhatsApp Business app rakh kar hashChat jorni hai. Kaise hoga?",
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
