import { A, B, Bullets, GuidePage, H2, P, Table } from "@/components/article-page";
import { CategoryPair } from "@/components/guide-figures";
import { metaRates, ratePkr } from "@/lib/content";
import { pageMeta } from "@/lib/page-meta";

/**
 * From Meta's categorization page (updated 3 Dec 2026, read 28 Dec 2026):
 *   - utility has to be non-promotional AND either specific to / requested by
 *     the user or essential / critical to them
 *   - mixed or unclear content is marketing; retargeting messages "are
 *     marketing even if requested by users"
 *   - since 9 Apr 2025 a wrong UTILITY is approved as MARKETING; a review can
 *     be requested for 60 days
 *   - approved templates are re-checked; 1 day's notice, none for an account
 *     already warned (16 Apr 2025)
 *   - from 1 Dec 2026 a marketing or utility template that should be
 *     authentication is rejected 1 day after notice, with no review
 */

const DESCRIPTION =
  "How Meta decides whether a WhatsApp template is marketing, utility or authentication, which wording changes it, and what the difference costs in PKR.";

export const metadata = pageMeta({
  path: "/whatsapp-template-categories",
  title: "WhatsApp Template Categories: Utility or Marketing",
  shareTitle: "Marketing, utility or authentication? How Meta sorts WhatsApp templates",
  description: DESCRIPTION,
});

const pkr = (c: "marketing" | "utility" | "authentication") => `PKR ${ratePkr(c).toFixed(2)}`;
const thousand = (c: "marketing" | "utility") =>
  `PKR ${Math.round(ratePkr(c) * 1000).toLocaleString("en-PK")}`;

const CASES = [
  ["“Your order 1182 has been dispatched.”", "Utility", "About one order the customer placed."],
  [
    "“Your order 1182 has been dispatched. Take 10% off your next one.”",
    "Marketing",
    "Mixed content. The offer decides it.",
  ],
  [
    "“Your monthly payment will be charged on 5 January.”",
    "Utility",
    "Tells the customer about something already agreed.",
  ],
  [
    "“Your subscription ends on 5 January. Renew today and save 20%.”",
    "Marketing",
    "It tries to win a renewal.",
  ],
  [
    "“You left two suits in your cart.”",
    "Marketing",
    "Meta lists cart reminders as marketing.",
  ],
  [
    "“Sorry for the delay. We have added PKR 500 credit to your account.”",
    "Marketing",
    "The apology would pass. The credit makes it marketing.",
  ],
  [
    "“How was your order 1182?”",
    "Utility",
    "The survey names one order.",
  ],
  ["“How do you like our shop?”", "Marketing", "A general survey isn't about any order."],
  ["“Happy birthday, Ayesha!”", "Marketing", "Meta counts greetings as building a relationship."],
  [
    "“The shoes you asked about are back.”",
    "Marketing",
    "Still marketing, even though the customer asked to know.",
  ],
  ["“Congratulations!”", "Marketing", "Too vague. Unclear messages are counted as marketing."],
] as const;

const FAQ = [
  {
    q: "What is the difference between utility and marketing on WhatsApp?",
    a: "A utility message tells one customer something about their own order, account, payment or appointment, and sells nothing. Everything else you send first is marketing, including greetings, reminders about a cart and offers.",
  },
  {
    q: "Can I pick utility to pay less?",
    a: "You choose the category when you submit, but Meta checks it against the wording. If the message promotes anything, Meta approves it as marketing and charges the marketing rate. Accounts that keep doing it are warned, and after a warning their templates are changed without notice.",
  },
  {
    q: "My approved utility template was changed to marketing. Can I get it back?",
    a: "You can ask for a review in Business Support Home within 60 days of the change. If the review goes against you, take the promotional part out and submit it as a new template.",
  },
  {
    q: "Which category is a festival greeting?",
    a: "Marketing. An Eid or birthday message isn't about an order, so it can't be utility, even when it contains no offer.",
  },
  {
    q: "Can I send a login code in a utility template?",
    a: "No. One-time codes can only go in authentication templates, which Meta supplies with fixed wording. Since 1 December 2026, a marketing or utility template that carries codes is rejected one day after Meta sends notice, and that decision can't be reviewed.",
  },
] as const;

export default function TemplateCategoriesPage() {
  return (
    <GuidePage
      slug="whatsapp-template-categories"
      title="Marketing, utility or authentication?"
      lead={`Meta files every WhatsApp template under one of three categories, and the category sets the price. In Pakistan a marketing message costs about ${pkr("marketing")} and a utility message about ${pkr("utility")}. Here is how Meta decides.`}
      description={DESCRIPTION}
      faq={FAQ}
      next={[
        "whatsapp-message-template-examples",
        "whatsapp-business-api-pricing-pakistan",
        "whatsapp-template-rejected",
      ]}
      fits="In hashChat you write a template, choose its category, send it to Meta and see whether it was approved. The messages are billed by Meta to your own account at Meta's rates, with nothing added by us."
      ask="Assalam o alaikum, mera template utility se marketing ho gaya hai, is ke bare mein poochna tha."
    >
      <section>
        <H2>The three categories</H2>
        <Table
          head={["Category", "What belongs in it", "Cost per message"]}
          rows={[
            [
              "Marketing",
              "Offers, new arrivals, invitations, greetings, cart reminders. Also anything Meta can't clearly place.",
              pkr("marketing"),
            ],
            [
              "Utility",
              "Order updates, payment reminders, appointments, account alerts. Nothing that sells.",
              pkr("utility"),
            ],
            [
              "Authentication",
              "One-time codes for signing in or confirming an order, in Meta's fixed wording.",
              pkr("authentication"),
            ],
          ]}
        />
        <P>
          Rates are Meta&rsquo;s for Pakistan since 1 October 2026, at PKR {metaRates.pkrPerUsd} to the
          dollar. Your replies inside the 24-hour window are a fourth kind, called service. They
          don&rsquo;t use templates.
        </P>
      </section>

      <section>
        <H2>The two tests for utility</H2>
        <P>A template has to pass both. Fail one and it is marketing.</P>
        <Bullets
          items={[
            <>
              <B>It promotes nothing.</B> No offer, no recommendation, no nudge to buy again or renew.
            </>,
            <>
              <B>It is about this customer, or they need to know it.</B> Either it concerns their own order,
              account or request, or it is essential: a product recall, a fraud warning, a service that has
              stopped working.
            </>,
          ]}
        />
        <CategoryPair />
      </section>

      <section>
        <H2>Small wording, different price</H2>
        <P>
          These follow the examples Meta gives. Meta adds that it judges the exact text, so a close cousin of
          one of these can still land in another category.
        </P>
        <Table
          head={["The message", "Category", "Why"]}
          rows={CASES.map(([m, c, w]) => [
            m,
            <span key="c" className={c === "Utility" ? "text-brand-teal" : "text-brand-sky"}>
              {c}
            </span>,
            w,
          ])}
        />
      </section>

      <section>
        <H2>What a mistake costs</H2>
        <P>
          A shop sends 1,000 order updates a month. As utility that is about <B>{thousand("utility")}</B>.
          Add &ldquo;10% off your next order&rdquo; to the last line and the same 1,000 messages cost about{" "}
          <B>{thousand("marketing")}</B>.
        </P>
        <P>
          There is a second cost. People can switch off marketing messages from a business while still getting
          their order updates. An update filed as marketing won&rsquo;t reach those customers at all.
        </P>
        <P>
          If you want to promote something to people who just bought, send the offer as its own marketing
          message a few days later. The order update stays cheap, and it still arrives.
        </P>
      </section>

      <section>
        <H2>When Meta disagrees with you</H2>
        <Bullets
          items={[
            <>
              <B>While you are submitting.</B> If you choose utility and Meta sees marketing, it doesn&rsquo;t
              reject the template. It approves it as marketing. Check the category in the approval, because
              that is what you will pay.
            </>,
            <>
              <B>After approval.</B> Meta keeps checking templates in use. It gives one day&rsquo;s notice by
              email before moving one to marketing. The template keeps working at the new price. An account
              that has already been warned gets no notice.
            </>,
            <>
              <B>If you think Meta is wrong.</B> You have 60 days to ask for a review.
            </>,
          ]}
        />
        <P>
          The notice goes to people with full control of your WhatsApp Business account. Make sure at least
          one of those email addresses is one you read.
        </P>
      </section>

      <section>
        <H2>Before you press submit</H2>
        <Bullets
          items={[
            "Cover the name and order number with your thumb. Does the rest still try to sell something?",
            "Is there an order, invoice, booking or account in the text? If not, choose marketing.",
            "Read the buttons too. A “Shop now” button under an order update is promotion too.",
            "Would a customer be glad to get this at 9 in the morning? If you hesitate, it is marketing.",
          ]}
        />
        <P>
          Our <A href="/tools/whatsapp-template-checker">template checker</A> flags the most common selling
          words before Meta sees them.
        </P>
      </section>
    </GuidePage>
  );
}
