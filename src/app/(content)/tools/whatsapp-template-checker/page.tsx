import { A, B, Bullets, H2, P, Table, ToolPage } from "@/components/article-page";
import { TemplateChecker } from "@/components/tools/template-checker";
import { pageMeta } from "@/lib/page-meta";

/** What the checker looks for, and whose rule each one is: src/lib/template-check.ts. */

const DESCRIPTION =
  "Paste a WhatsApp message template and see what Meta would reject before you submit it: variables, lengths, wording, buttons and category. Free.";

export const metadata = pageMeta({
  path: "/tools/whatsapp-template-checker",
  title: "WhatsApp Template Checker (Free)",
  shareTitle: "WhatsApp template checker: find the mistake before Meta does",
  description: DESCRIPTION,
  type: "website",
});

const FAQ = [
  {
    q: "If the checker finds nothing, will Meta approve my template?",
    a: "Not necessarily. The checker covers the rules Meta has written down. Meta's reviewers also judge whether the content fits its commerce and messaging policies, and that needs a decision no tool can make for you.",
  },
  {
    q: "Is my message sent to Meta or to hashChat?",
    a: "No. The check runs inside your browser. Nothing you type is sent or saved.",
  },
  {
    q: "Does it work for Urdu templates?",
    a: "Yes for the parts that don't depend on language: variables, lengths, buttons. The wording checks know the most common Urdu words for sales and threats, but they are stronger in English.",
  },
  {
    q: "How long does Meta take to review a template?",
    a: "Meta says up to 24 hours. If a template is rejected, you can edit and resubmit it, or appeal.",
  },
  {
    q: "Can I check one-time code templates?",
    a: "No. Those have to be built from Meta's fixed authentication templates, so there is no wording of your own to check. Marketing and utility templates are not allowed to carry login codes.",
  },
] as const;

export default function TemplateCheckerPage() {
  return (
    <ToolPage
      slug="whatsapp-template-checker"
      title="WhatsApp template checker"
      lead="Paste your message before you submit it to Meta. The checker points out what would get it rejected, or charged as marketing."
      description={DESCRIPTION}
      tool={<TemplateChecker />}
      faq={FAQ}
      sources={[
        {
          name: "Meta: Template review",
          url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/template-review",
        },
        {
          name: "Meta: Template components",
          url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/components",
        },
        {
          name: "Meta: Template categorization",
          url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/template-categorization",
        },
      ]}
      next={[
        "whatsapp-message-template-examples",
        "whatsapp-template-rejected",
        "whatsapp-template-categories",
      ]}
    >
      <section>
        <H2>What it checks</H2>
        <Table
          head={["Check", "The rule"]}
          rows={[
            [
              "Variables",
              "Written as {{1}} or {{first_name}}, counted from 1 without gaps, never the first or last thing in the message.",
            ],
            [
              "Lengths",
              "Body up to 1,024 characters, header and footer up to 60 each, button labels up to 40.",
            ],
            ["Header and footer", "One variable at most in the header, none in the footer."],
            ["Buttons", "Up to 10. With more than three, WhatsApp hides some behind “See all options”."],
            [
              "Sensitive details",
              "No asking for full card, bank account or CNIC numbers. The last four digits are allowed.",
            ],
            ["Threats", "No legal threats or public shaming, even in a payment reminder."],
            ["Category", "Selling words inside a message you marked as utility."],
          ]}
        />
        <P>
          Two of the warnings are our reading of the rules. Meta says a template can have &ldquo;too many
          variables&rdquo; for its length without giving a number, so we warn below three fixed words for
          each variable. And Meta reads for meaning, while we look for words such as &ldquo;sale&rdquo; or
          &ldquo;20% off&rdquo;. Treat those two as a nudge to read your message again.
        </P>
      </section>

      <section>
        <H2>The same message, before and after</H2>
        <P>
          This is the example behind the &ldquo;Try one with mistakes&rdquo; button. It was submitted as an
          order update:
        </P>
        <blockquote className="mt-4 rounded-2xl border border-line bg-surface-2 p-5 leading-relaxed text-ink">
          {"{{1}}, your order {{3}} is confirmed! Get 20% off your next order today. Pay to {{2}}"}
        </blockquote>
        <Bullets
          items={[
            "It starts with a variable and ends with one.",
            "The variables run 1, 3, 2.",
            "The discount makes the whole message marketing, at about three times the price.",
          ]}
        />
        <P>Fixed, it says the same useful thing and stays an order update:</P>
        <blockquote className="mt-4 rounded-2xl border border-line bg-surface-2 p-5 leading-relaxed text-ink">
          {
            "Hello {{1}}, your order {{2}} is confirmed. Please pay PKR {{3}} to the rider when it arrives. Thank you."
          }
        </blockquote>
      </section>

      <section>
        <H2>What it can&rsquo;t see</H2>
        <Bullets
          items={[
            <>
              <B>Copies.</B> Meta rejects a template whose text and footer match one you already have. Check
              your template list first.
            </>,
            <>
              <B>Products.</B> Alcohol, tobacco, medicines and gambling are banned or restricted by
              WhatsApp&rsquo;s messaging policy, whatever the wording.
            </>,
            <>
              <B>Links.</B> Use your own full web address. A reader who can&rsquo;t tell where a shortened
              link goes is more likely to report you.
            </>,
          ]}
        />
        <P>
          If Meta has already said no, start with <A href="/whatsapp-template-rejected">the reasons for
          rejection and how to appeal</A>. If you need a starting point, copy one of our{" "}
          <A href="/whatsapp-message-template-examples">ready templates</A>.
        </P>
      </section>
    </ToolPage>
  );
}
