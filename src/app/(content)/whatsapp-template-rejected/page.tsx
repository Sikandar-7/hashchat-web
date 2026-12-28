import type { Metadata } from "next";
import Link from "next/link";

import { TemplateAnatomy } from "@/components/guide-figures";
import { GuideByline, GuideEnd } from "@/components/guide-parts";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { founder, metaLimits, site, waLink } from "@/lib/content";
import { guides } from "@/lib/guides";

/**
 * Why Meta rejects WhatsApp message templates, and how to fix or appeal.
 *
 * Meta's facts, read 19 Dec 2026:
 * https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/template-review
 * (updated 17 Jun 2026)
 *   - reviewed by automated systems and people; a decision within 24 hours;
 *     WhatsApp Manager notification + email to Business Suite admins
 *   - approved shows as "Active - Quality pending"
 *   - variables need sample values (Add Sample)
 *   - common rejections: {{1}} format, no # $ % in variables, sequential,
 *     too many variables for the length, can't start or end with one;
 *     Commerce Policy; asking for full card / account / national ID
 *     numbers or documents holding them (partial, e.g. last 4, is OK);
 *     threatening legal action or public shaming; character limits;
 *     same body and footer as an existing template (not AUTHENTICATION)
 *   - reason in Business Support Home > Account Overview > View my accounts
 *     > business > WABA > Rejected message templates, and by email
 *   - appeal must include a sample; decided within 24 hours; a disabled
 *     template can be edited and resubmitted
 * Template counts per account are metaLimits in src/lib/content.ts.
 * hashChat's side is the panel's own code (wacrm Settings > Templates:
 * category, sample values, status badge, Meta's rejection reason shown).
 */

const SLUG = "whatsapp-template-rejected";
const PAGE_URL = `${site.url}/${SLUG}`;
/** First live / last real change to what the page says — src/lib/guides.ts. */
const { published: PUBLISHED, updated: UPDATED } = guides[SLUG];

export const metadata: Metadata = {
  title: "WhatsApp Template Rejected? Reasons and Fixes",
  description:
    "Why Meta rejects WhatsApp message templates — variable formatting, policy, sensitive details, threats, duplicates — and how to fix, resubmit or appeal.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "article",
    url: PAGE_URL,
    title: "WhatsApp template rejected? Reasons and fixes",
    description:
      "Meta's common rejection reasons, and how to fix, resubmit or appeal.",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
};

/** Meta's variable-formatting rules, each with a broken and a fixed body. */
const VARIABLE_RULES = [
  {
    rule: "Variables are written {{1}}, {{2}} …",
    bad: "Hi {1}, your order is ready.",
    good: "Hi {{1}}, your order is ready.",
  },
  {
    rule: "Numbered in order, with no gaps",
    bad: "Hi {{1}}, order {{3}} ships on {{2}}.",
    good: "Hi {{1}}, order {{2}} ships on {{3}}.",
  },
  {
    rule: "Not at the very start or end",
    bad: "{{1}}, your bill is ready: {{2}}",
    good: "Hello {{1}}, your bill of {{2}} is ready. Thank you.",
  },
  {
    rule: "No symbols inside a variable",
    bad: "Pay {{#1}} by Friday.",
    good: "Please pay {{1}} by Friday.",
  },
] as const;

const FAQ = [
  {
    q: "Why was my WhatsApp template rejected?",
    a: "Meta lists a few common reasons: variables written wrongly ({{1}} is the right form, numbered in order, not at the very start or end), too many variables for a short message, content that breaks WhatsApp's commerce or business policies, asking customers for full card, bank account or ID numbers, threatening wording, text over the length limits, and copying an existing template word for word. The rejection notice from Meta says which one applies.",
  },
  {
    q: "How long does WhatsApp template approval take?",
    a: "Meta says a decision can take up to 24 hours. An appeal is also decided within 24 hours.",
  },
  {
    q: "Can I ask customers for their CNIC number in a template?",
    a: "Not the full number. Meta's policy forbids asking for full national ID numbers, card numbers or bank account numbers, or for documents that contain them. Asking for part of one, such as the last four digits, is allowed.",
  },
  {
    q: "Can a payment reminder template be rejected?",
    a: "Yes, if it threatens the customer. Meta rejects templates that threaten legal action or public shaming. A plain reminder with the amount, the due date and how to pay is fine.",
  },
  {
    q: "How many templates can a WhatsApp Business account have?",
    a: `${metaLimits.templatesUnverified} per WhatsApp Business account until the business is verified with Meta, and ${metaLimits.templatesVerified.toLocaleString("en-US")} after.`,
  },
] as const;

export default function TemplateRejectedPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${PAGE_URL}/#article`,
        headline: "WhatsApp template rejected? Meta's reasons, and how to fix them",
        description:
          "Why Meta rejects WhatsApp message templates, and how to fix, resubmit or appeal one.",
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
          { "@type": "ListItem", position: 3, name: "Template rejected", item: PAGE_URL },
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
          WhatsApp template rejected? Meta&rsquo;s reasons, and how to fix
          them
        </h1>

        <p className="mt-5 text-lg leading-relaxed text-ink-muted">
          Every message a business starts on the WhatsApp Business API — a
          broadcast, an order update, a payment reminder — goes out as a
          template Meta has approved. When one is rejected, the reason is
          almost always on a short list. Here it is, with how to fix each.
        </p>

        <GuideByline slug="whatsapp-template-rejected" />

        <div className="prose-invert mt-12 space-y-12">
          <section>
            <h2 className="font-display text-2xl font-bold">
              How review works
            </h2>
            <p className="mt-4 leading-relaxed text-ink-muted">
              When you submit a template, Meta checks it with automated
              systems and, where needed, people. A decision can take{" "}
              <strong className="text-ink">up to 24 hours</strong>. Meta then
              shows it in WhatsApp Manager and emails the admins of your
              business account.
            </p>
            <p className="mt-4 leading-relaxed text-ink-muted">
              An approved template shows as{" "}
              <strong className="text-ink">Active – Quality pending</strong>{" "}
              and can be sent straight away; the quality part fills in as
              customers react to it. A rejected one can be edited and
              submitted again, or appealed.
            </p>
            <p className="mt-4 leading-relaxed text-ink-muted">
              If your template has variables — the{" "}
              <code className="text-ink">{"{{1}}"}</code> slots where a name,
              an amount or an order number goes — you also have to give{" "}
              <strong className="text-ink">sample values</strong>, so the
              reviewer can see what the message will look like. A template
              with real-looking samples is easier to approve than one with
              blanks.
            </p>
            <TemplateAnatomy />
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">
              Reason 1: the variables
            </h2>
            <p className="mt-4 leading-relaxed text-ink-muted">
              The most mechanical rejections, and the easiest to fix. Meta
              wants variables in a strict form:
            </p>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-line">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-line bg-surface-2">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Rule</th>
                    <th className="px-4 py-3 font-semibold">Rejected</th>
                    <th className="px-4 py-3 font-semibold">Fixed</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {VARIABLE_RULES.map((r) => (
                    <tr key={r.rule}>
                      <th scope="row" className="px-4 py-3 align-top font-medium text-ink">
                        {r.rule}
                      </th>
                      <td className="px-4 py-3 align-top font-mono text-xs text-ink-muted">
                        {r.bad}
                      </td>
                      <td className="px-4 py-3 align-top font-mono text-xs text-ink">
                        {r.good}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 leading-relaxed text-ink-muted">
              Meta also rejects a template with{" "}
              <strong className="text-ink">
                too many variables for its length
              </strong>{" "}
              — a short message that is mostly blanks. Either use fewer
              variables or write more of the message out.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">
              Reason 2: asking for sensitive details
            </h2>
            <p className="mt-4 leading-relaxed text-ink-muted">
              WhatsApp&rsquo;s business policy doesn&rsquo;t allow a template
              to ask customers for{" "}
              <strong className="text-ink">
                full card numbers, bank account numbers or national ID numbers
              </strong>{" "}
              — in Pakistan, that includes a full CNIC number — or for
              documents that contain them, such as a photo of an ID card.
            </p>
            <p className="mt-4 leading-relaxed text-ink-muted">
              Asking for part of a number is allowed. &ldquo;Please confirm the
              last four digits of your CNIC&rdquo; can pass where &ldquo;send
              your CNIC number&rdquo; won&rsquo;t. If you genuinely need a
              full ID, collect it somewhere built for it, not in a WhatsApp
              template.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">
              Reason 3: threatening wording
            </h2>
            <p className="mt-4 leading-relaxed text-ink-muted">
              Meta rejects templates that threaten the customer —{" "}
              <strong className="text-ink">
                legal action, or shaming them in public
              </strong>
              . This catches a lot of payment and instalment reminders. Compare:
            </p>
            <ul className="mt-4 space-y-3 leading-relaxed text-ink-muted">
              <li>
                <strong className="text-ink">Rejected:</strong> &ldquo;Pay{" "}
                {"{{1}}"} today or we will take legal action against
                you.&rdquo;
              </li>
              <li>
                <strong className="text-ink">Fine:</strong> &ldquo;Hello{" "}
                {"{{1}}"}, a reminder that your payment of {"{{2}}"} was due
                on {"{{3}}"}. Reply here if you need help paying.&rdquo;
              </li>
            </ul>
            <p className="mt-4 leading-relaxed text-ink-muted">
              The second one states the facts and leaves the door open. It is
              also the kind of message customers are less likely to block or
              report, which protects the number.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">
              Reason 4: what you are selling
            </h2>
            <p className="mt-4 leading-relaxed text-ink-muted">
              Meta treats everything in a message about something for sale —
              the description, the price, fees and taxes, any legal small
              print — as part of a transaction, and transactions must follow{" "}
              <strong className="text-ink">WhatsApp&rsquo;s Commerce
              Policy</strong>. A template selling something on WhatsApp&rsquo;s
              prohibited list is rejected however it is worded. Templates
              that read as spam or a scam are rejected too.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">
              Reason 5: length and copies
            </h2>
            <ul className="mt-4 space-y-3 leading-relaxed text-ink-muted">
              <li>
                <strong className="text-ink">Too long.</strong> The body has a
                character limit that depends on the kind of template, and
                the number of emojis can be limited as well.
              </li>
              <li>
                <strong className="text-ink">A duplicate.</strong> A template
                with the same body and footer as one you already have is
                rejected. Meta&rsquo;s notice names the existing template, so
                use that one or change the wording. (Authentication templates,
                for one-time passwords, are exempt from this check.)
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">
              Finding the reason, and appealing
            </h2>
            <p className="mt-4 leading-relaxed text-ink-muted">
              Meta emails the reason, and it is also in{" "}
              <strong className="text-ink">Business Support Home</strong>:{" "}
              <span className="text-ink">
                Account Overview &rsaquo; View my accounts &rsaquo; your
                business &rsaquo; your WhatsApp account &rsaquo; Rejected
                message templates
              </span>
              .
            </p>
            <p className="mt-4 leading-relaxed text-ink-muted">
              If the reason is one of the above, fixing it and submitting again
              is quickest. If you think the template follows the rules, you
              can appeal: open it under{" "}
              <span className="text-ink">Message templates</span> in WhatsApp
              Manager, add sample values (an appeal has to include them), and
              submit. Meta decides appeals within 24 hours. A template that was
              approved and later disabled can be edited and submitted again
              the same way.
            </p>
            <p className="mt-4 leading-relaxed text-ink-muted">
              One limit worth knowing while you experiment: a WhatsApp
              Business account can hold {metaLimits.templatesUnverified}{" "}
              templates until the business is verified with Meta, and{" "}
              {metaLimits.templatesVerified.toLocaleString("en-US")} after.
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
            <p className="mt-6 text-sm leading-relaxed text-ink-faint">
              Source: Meta&rsquo;s developer documentation on{" "}
              <a
                href="https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/template-review"
                className="underline underline-offset-4 hover:text-ink-muted"
                rel="noopener noreferrer"
                target="_blank"
              >
                template review
              </a>
              , checked 19 December 2026.
            </p>
          </section>

          <GuideEnd slug="whatsapp-template-rejected" />

          <section>
            <h2 className="font-display text-2xl font-bold">Read next</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <Link
                href="/how-to-send-whatsapp-broadcast-pakistan"
                className="rounded-2xl border border-line bg-surface/60 p-5 transition hover:border-brand-sky"
              >
                <p className="font-medium text-ink">Sending a broadcast</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  Templates, opt-in, and sends that don&rsquo;t get a number
                  blocked.
                </p>
              </Link>
              <Link
                href="/whatsapp-business-api-pricing-pakistan"
                className="rounded-2xl border border-line bg-surface/60 p-5 transition hover:border-brand-sky"
              >
                <p className="font-medium text-ink">What templates cost</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  Meta&rsquo;s per-message rates in rupees, by category.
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
            <h2 className="font-display text-xl font-bold">
              Where hashChat fits
            </h2>
            <p className="mt-3 leading-relaxed text-ink-muted">
              In hashChat you write templates under{" "}
              <span className="text-ink">Settings &rsaquo; Templates</span>:
              pick the category, add sample values for each variable, and
              submit to Meta without opening WhatsApp Manager. Each template
              shows its status — pending, approved, rejected — and when Meta
              rejects one, its reason is shown next to it.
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
                  "Assalam o alaikum — mera WhatsApp template reject ho gaya hai, madad chahiye.",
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
