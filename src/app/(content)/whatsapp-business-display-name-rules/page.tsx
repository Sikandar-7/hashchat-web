import type { Metadata } from "next";
import Link from "next/link";

import { NameExamples } from "@/components/guide-figures";
import { GuideByline, GuideEnd } from "@/components/guide-parts";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { founder, site, waLink } from "@/lib/content";
import { guides } from "@/lib/guides";

/**
 * The display name on the WhatsApp Business API: Meta's naming rules, why a
 * name gets rejected, and how to change it.
 *
 * Meta's facts, read 19 Dec 2026:
 * https://www.facebook.com/business/help/757569725593362
 * (Display name guidelines for the WhatsApp Business platform)
 *   - three principles: policy compliance, accurate representation, clear
 *     relationship with the legal name and external branding
 *   - not a generic term ("Fashion") or a generic place ("New York")
 *   - no "Official" / "Verified"; no Meta, WhatsApp or Facebook
 *   - no promotional language; not a website or email address
 *   - a personal name only if the business is clear on external sources
 *   - a brand whose owner isn't obvious: "Brand by Company"; agencies and
 *     distributors need the relationship stated on the website
 *   - branding consistent with the website or verified legal name;
 *     abbreviations and a location or department added are accepted
 * https://developers.facebook.com/documentation/business-messaging/whatsapp/display-names
 * (updated 16 Jun 2026)
 *   - set when registering the number; shown on the profile, and at the top
 *     of chats and in the chat list once approved; a name the customer saved
 *     shows instead
 *   - verified automatically on reaching a higher messaging limit
 *   - rejected: edit it, or appeal via (Enterprise) Developer Support
 *   - changes: 10 per 30 days; re-register within 14 days of approval or
 *     submit again; Official Business Account: ask direct support
 *   - WhatsApp Manager > Account tools > Phone numbers > Profile > Edit
 * Examples on the page are made up and labelled as such.
 */

const SLUG = "whatsapp-business-display-name-rules";
const PAGE_URL = `${site.url}/${SLUG}`;
/** First live / last real change to what the page says — src/lib/guides.ts. */
const { published: PUBLISHED, updated: UPDATED } = guides[SLUG];

export const metadata: Metadata = {
  title: "WhatsApp Business Display Name: Rules and Rejections",
  description:
    "Meta's rules for a WhatsApp Business API display name, the common reasons a name is rejected, and how to change it — with examples.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "article",
    url: PAGE_URL,
    title: "WhatsApp Business display name rules",
    description:
      "Meta's naming rules, why names get rejected, and how to change one.",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
};

/** Meta's rules as do / don't pairs, with made-up Pakistani examples. */
const RULES = [
  {
    rule: "Name the business, not the category",
    no: "Mobile Accessories",
    yes: "Saba Mobile Accessories",
    why: "A generic word on its own is not accepted.",
  },
  {
    rule: "Not just a place",
    no: "Lahore",
    yes: "Saba Mobile Accessories Lahore",
    why: "A city alone is refused; a city added to your name is fine.",
  },
  {
    rule: "No “Official” or “Verified”",
    no: "Saba Mobiles Official",
    yes: "Saba Mobiles",
    why: "Meta treats these as claiming a status the business doesn't have.",
  },
  {
    rule: "No Meta, WhatsApp or Facebook",
    no: "Saba Mobiles WhatsApp",
    yes: "Saba Mobiles",
    why: "The name can't refer to Meta or any of its apps.",
  },
  {
    rule: "No offers or slogans",
    no: "Saba Mobiles – 20% Off",
    yes: "Saba Mobiles",
    why: "The name is the business's name only, without advertising.",
  },
  {
    rule: "Not a web or email address",
    no: "sabamobiles.pk",
    yes: "Saba Mobiles",
    why: "Refused to keep names from looking like phishing.",
  },
] as const;

const FAQ = [
  {
    q: "Why was my WhatsApp Business display name rejected?",
    a: "Usually because it breaks one of Meta's naming rules: it is a generic word or just a place, it includes \"Official\" or \"Verified\", it mentions WhatsApp, Meta or Facebook, it carries an offer or slogan, it is written as a web or email address, or nothing online connects it to your business. Change the name so it matches how your business is shown on its website or social pages, or appeal.",
  },
  {
    q: "How many times can I change my display name?",
    a: "Meta allows 10 changes in any 30-day period. Each new name is reviewed again, and once it is approved you have 14 days to re-register the number for the new name to take effect.",
  },
  {
    q: "Is an approved display name the same as the green tick?",
    a: "No. An approved display name is shown at the top of chats and in the chat list. The green tick is a separate badge that you request from Meta. An approved display name is one of the conditions for asking.",
  },
  {
    q: "Can I use my own name as the display name?",
    a: "Only if it is clear from outside sources — a website or social media page — what business it is. Meta's example is a personal name followed by what the business does.",
  },
  {
    q: "Why do some customers see a different name for my business?",
    a: "If a customer has saved your number in their phone, WhatsApp shows the name they saved instead of your display name.",
  },
] as const;

export default function DisplayNamePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${PAGE_URL}/#article`,
        headline: "WhatsApp Business display name: Meta's rules and why names are rejected",
        description:
          "Meta's rules for a WhatsApp Business API display name, the common reasons for rejection, and how to change one.",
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
          { "@type": "ListItem", position: 2, name: "Guides", item: `${site.url}/guides` },
          { "@type": "ListItem", position: 3, name: "Display name rules", item: PAGE_URL },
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
          ·{" "}
          <Link href="/guides" className="hover:text-ink-muted">
            Guides
          </Link>
        </p>

        <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
          WhatsApp Business display name: the rules, and why names get
          rejected
        </h1>

        <p className="mt-5 text-lg leading-relaxed text-ink-muted">
          The display name is the name customers see on your WhatsApp
          profile. On the API, Meta checks it against a short set of rules,
          and a name that breaks one is rejected. Here are the rules, with
          examples, and what to do when yours comes back.
        </p>

        <GuideByline slug="whatsapp-business-display-name-rules" />

        <div className="prose-invert mt-12 space-y-12">
          <section>
            <h2 className="font-display text-2xl font-bold">
              What the display name is
            </h2>
            <p className="mt-4 leading-relaxed text-ink-muted">
              You give a display name when you register a number on the
              WhatsApp Business API. It appears on your business profile
              straight away. Once Meta has approved it, it also appears at the
              top of each chat and in the customer&rsquo;s chat list, which is
              where most people will notice it.
            </p>
            <p className="mt-4 leading-relaxed text-ink-muted">
              Approval isn&rsquo;t a separate application. Meta reviews the
              name automatically when the number reaches a higher messaging
              limit — the point at which it can start conversations with more
              people. The{" "}
              <Link
                href="/whatsapp-business-api-messaging-limits"
                className="text-brand-sky hover:underline"
              >
                messaging limits guide
              </Link>{" "}
              explains how that happens.
            </p>
            <p className="mt-4 leading-relaxed text-ink-muted">
              One thing no rule changes: if a customer has saved your number
              in their phone, WhatsApp shows the name they saved instead.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">
              Meta&rsquo;s rules, with examples
            </h2>
            <p className="mt-4 leading-relaxed text-ink-muted">
              Meta&rsquo;s guidelines come down to three things: the name
              follows WhatsApp&rsquo;s policies, it accurately represents the
              business, and it clearly matches the business&rsquo;s legal name
              or the brand it uses in public. The examples below are made up,
              for a mobile accessories shop.
            </p>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-line">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-line bg-surface-2">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Rule</th>
                    <th className="px-4 py-3 font-semibold">Rejected</th>
                    <th className="px-4 py-3 font-semibold">Accepted</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {RULES.map((r) => (
                    <tr key={r.rule}>
                      <th scope="row" className="px-4 py-3 align-top font-medium text-ink">
                        {r.rule}
                        <span className="mt-1 block text-xs font-normal text-ink-faint">
                          {r.why}
                        </span>
                      </th>
                      <td className="px-4 py-3 align-top text-ink-muted">{r.no}</td>
                      <td className="px-4 py-3 align-top text-ink">{r.yes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <NameExamples />
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">
              The rule that catches most businesses
            </h2>
            <p className="mt-4 leading-relaxed text-ink-muted">
              Meta has to be able to connect the name to your business from
              the outside. A display name that can&rsquo;t be found anywhere
              — on your website, your Facebook or Instagram page, your shop
              listing — is rejected even if it breaks no other rule. In
              practice, that means:
            </p>
            <ul className="mt-4 space-y-3 leading-relaxed text-ink-muted">
              <li>
                <strong className="text-ink">Use the name you trade under.</strong>{" "}
                The one on your signboard, website and social pages, or your
                registered company name.
              </li>
              <li>
                <strong className="text-ink">Short forms are fine.</strong>{" "}
                Meta accepts abbreviations of the company name, and the name
                with a city, a department or even a staff member&rsquo;s name
                added.
              </li>
              <li>
                <strong className="text-ink">A brand of a bigger company?</strong>{" "}
                If it isn&rsquo;t obvious who owns the brand, write it as
                &ldquo;Brand by Company&rdquo;, and make sure the link is
                stated somewhere public.
              </li>
              <li>
                <strong className="text-ink">Agencies and distributors.</strong>{" "}
                If you run WhatsApp for a client or a brand you distribute,
                the relationship has to be stated on a website page Meta can
                see.
              </li>
              <li>
                <strong className="text-ink">Your own name.</strong> Accepted
                only when outside sources make clear what the business is —
                Meta&rsquo;s example is a name followed by the trade.
              </li>
            </ul>
            <p className="mt-4 leading-relaxed text-ink-muted">
              The name also has to fit WhatsApp&rsquo;s business and commerce
              policies. A name that advertises something WhatsApp doesn&rsquo;t
              allow businesses to sell won&rsquo;t pass, however it is
              written.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">
              If your name is rejected
            </h2>
            <ol className="mt-4 space-y-3 leading-relaxed text-ink-muted">
              <li>
                <strong className="text-ink">1.</strong> Compare the name with
                the rules above. Most rejections are one of them.
              </li>
              <li>
                <strong className="text-ink">2.</strong> Check that the name
                appears, spelled the same way, on your website or business
                pages. If it doesn&rsquo;t, either add it there or change the
                display name to the name that does.
              </li>
              <li>
                <strong className="text-ink">3.</strong> Edit the display name
                and let Meta review it again — or, if you are sure it meets
                the rules, appeal through Meta&rsquo;s developer support.
              </li>
            </ol>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">
              Changing your display name
            </h2>
            <p className="mt-4 leading-relaxed text-ink-muted">
              In{" "}
              <strong className="text-ink">WhatsApp Manager</strong>, go to{" "}
              <span className="text-ink">
                Account tools &rsaquo; Phone numbers
              </span>
              , pick the number, open the{" "}
              <span className="text-ink">Profile</span> tab and choose{" "}
              <span className="text-ink">Edit</span> next to the display name.
              A few things to know before you do:
            </p>
            <ul className="mt-4 space-y-3 leading-relaxed text-ink-muted">
              <li>
                <strong className="text-ink">Every change is reviewed.</strong>{" "}
                The new name goes through the same check as the first one.
              </li>
              <li>
                <strong className="text-ink">10 changes in 30 days.</strong>{" "}
                That is Meta&rsquo;s limit.
              </li>
              <li>
                <strong className="text-ink">Re-register within 14 days.</strong>{" "}
                After the new name is approved, the number has to be
                registered again for the name to take effect. Miss the 14
                days and the name has to be submitted again. Re-registering
                before approval does nothing.
              </li>
              <li>
                <strong className="text-ink">Green tick numbers.</strong> A
                number with the verified badge can&rsquo;t change its name
                this way; Meta asks those businesses to contact its support.
              </li>
            </ul>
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
            <p className="mt-6 text-sm leading-relaxed text-ink-faint">
              Sources: Meta&rsquo;s{" "}
              <a
                href="https://www.facebook.com/business/help/757569725593362"
                className="underline underline-offset-4 hover:text-ink-muted"
                rel="noopener noreferrer"
                target="_blank"
              >
                display name guidelines
              </a>{" "}
              and{" "}
              <a
                href="https://developers.facebook.com/documentation/business-messaging/whatsapp/display-names"
                className="underline underline-offset-4 hover:text-ink-muted"
                rel="noopener noreferrer"
                target="_blank"
              >
                developer documentation on display names
              </a>
              , checked 19 December 2026.
            </p>
          </section>

          <GuideEnd slug="whatsapp-business-display-name-rules" />

          <section>
            <h2 className="font-display text-2xl font-bold">Read next</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <Link
                href="/whatsapp-green-tick-verification-pakistan"
                className="rounded-2xl border border-line bg-surface/60 p-5 transition hover:border-brand-sky"
              >
                <p className="font-medium text-ink">The green tick</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  What the badge is, and why it can&rsquo;t be bought.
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
              <Link
                href="/whatsapp-business-api-pakistan"
                className="rounded-2xl border border-line bg-surface/60 p-5 transition hover:border-brand-sky"
              >
                <p className="font-medium text-ink">Getting the API</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  What a business in Pakistan needs, and what it costs.
                </p>
              </Link>
            </div>
          </section>

          <section className="rounded-2xl border border-line bg-surface/60 p-7">
            <h2 className="font-display text-xl font-bold">
              Where hashChat fits
            </h2>
            <p className="mt-3 leading-relaxed text-ink-muted">
              hashChat connects to your own WhatsApp Business account, so the
              display name is yours and stays in your WhatsApp Manager. When
              you connect a new number, you enter the name in Meta&rsquo;s own
              signup window. Not sure a name will pass? Ask us before you
              connect.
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
                  "Assalam o alaikum — WhatsApp display name ke baare mein poochna hai.",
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
