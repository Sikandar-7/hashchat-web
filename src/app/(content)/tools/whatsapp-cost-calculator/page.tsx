import { A, B, Bullets, H2, P, Table, ToolPage } from "@/components/article-page";
import { CostCalculator } from "@/components/tools/cost-calculator";
import { metaRates, ratePkr } from "@/lib/content";
import { monthCost, rupees, type Month } from "@/lib/message-cost";
import { pageMeta } from "@/lib/page-meta";

/** Rates and the exchange rate come from metaRates; the examples from monthCost. */

const DESCRIPTION =
  "Work out what Meta charges for a month of WhatsApp Business API messages in Pakistan, in rupees: offers, order updates, codes and replies.";

export const metadata = pageMeta({
  path: "/tools/whatsapp-cost-calculator",
  title: "WhatsApp API Cost Calculator in PKR",
  shareTitle: "WhatsApp API cost calculator for Pakistan, in rupees",
  description: DESCRIPTION,
  type: "website",
});

const free = metaRates.freeServicePerNumber.toLocaleString("en");
const each = (c: "marketing" | "utility" | "service") => `PKR ${ratePkr(c).toFixed(2)}`;

const EXAMPLES: { who: string; what: string; month: Month }[] = [
  {
    who: "A tailor who only answers",
    what: "900 replies a month, no broadcasts",
    month: { marketing: 0, utility: 0, authentication: 0, service: 900, numbers: 1 },
  },
  {
    who: "An online clothes shop",
    what: "One offer to 1,000 customers, 400 order updates, 2,500 replies",
    month: { marketing: 1000, utility: 400, authentication: 0, service: 2500, numbers: 1 },
  },
  {
    who: "A clinic",
    what: "1,200 appointment reminders, 1,800 replies",
    month: { marketing: 0, utility: 1200, authentication: 0, service: 1800, numbers: 1 },
  },
  {
    who: "A distributor with two numbers",
    what: "Weekly rate list to 800 shops, 3,000 order updates, 6,000 replies",
    month: { marketing: 3200, utility: 3000, authentication: 0, service: 6000, numbers: 2 },
  },
];

const FAQ = [
  {
    q: "Is this the full cost of using the API?",
    a: "No. This is Meta's part. You also pay for the software you send from, and some providers add their own margin to Meta's rates. Ask any provider for both numbers separately.",
  },
  {
    q: "Why are the prices in dollars?",
    a: "The rupee isn't one of the currencies Meta bills in. In dollars the price is fixed, and the rupee cost moves with the exchange rate your bank uses. That is why the calculator lets you change it.",
  },
  {
    q: "Am I charged for messages that don't arrive?",
    a: "No. Meta charges when a message is delivered. If a number is wrong or the message is refused, there is no charge.",
  },
  {
    q: "Are messages from customers charged?",
    a: "No. Meta never charges for what a customer sends to you.",
  },
  {
    q: "Do the free replies carry over to next month?",
    a: `No. Each number gets ${free} free replies a month and the count starts again every month. Unused ones are lost.`,
  },
  {
    q: "Do messages from the WhatsApp Business app count?",
    a: "No. If your number is on both the app and the API, what you send from the app stays free. Only messages sent through the API are charged.",
  },
] as const;

export default function CostCalculatorPage() {
  return (
    <ToolPage
      slug="whatsapp-cost-calculator"
      title="WhatsApp API cost calculator"
      lead="Enter a normal month. The total is what Meta would charge for messages to Pakistani numbers."
      description={DESCRIPTION}
      tool={<CostCalculator />}
      faq={FAQ}
      sources={[
        {
          name: "Meta: Pricing on the WhatsApp Business Platform",
          url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing",
        },
      ]}
      next={[
        "whatsapp-business-api-pricing-pakistan",
        "whatsapp-template-categories",
        "whatsapp-24-hour-customer-service-window",
      ]}
    >
      <section>
        <H2>Four example months</H2>
        <P>
          Worked out with the same rates as the calculator, at PKR {metaRates.pkrPerUsd} to the dollar. The
          businesses are made up; the arithmetic is real.
        </P>
        <Table
          head={["Business", "Messages in a month", "Meta charges about"]}
          rows={EXAMPLES.map((e) => [e.who, e.what, <B key="t">{rupees(monthCost(e.month).usd)}</B>])}
        />
        <P>
          Look at the tailor: a business that only answers its customers can use the API and pay Meta
          nothing. The bill comes from messages you start.
        </P>
      </section>

      <section>
        <H2>How the total is worked out</H2>
        <Bullets
          items={[
            <>
              <B>Marketing</B> costs {each("marketing")} a message. Every offer, invitation or &ldquo;we miss
              you&rdquo; message is marketing.
            </>,
            <>
              <B>Utility</B> costs {each("utility")}. Order updates, payment reminders and appointments, as
              long as they sell nothing.
            </>,
            <>
              <B>Replies</B> are free for the first {free} a month on each number, then {each("service")}{" "}
              each. A reply is anything sent within 24 hours of the customer&rsquo;s last message, by a
              person or a bot. Long answers split into five short messages count as five.
            </>,
          ]}
        />
        <P>
          These rates started on 1 October 2026. Meta can change them on the first of January, April, July
          and October. Its notice for 1 January 2027 lists changes for India, Indonesia and Colombia, and
          none for Pakistan.
        </P>
      </section>

      <section>
        <H2>Three ways to bring it down</H2>
        <Bullets
          items={[
            <>
              <B>Keep offers out of order updates.</B> One line about a discount turns a{" "}
              {each("utility")} message into a {each("marketing")} one. See{" "}
              <A href="/whatsapp-template-categories">how Meta decides</A>.
            </>,
            <>
              <B>Send offers to people who buy.</B> A message to 300 regular customers costs less than a
              third of one to 1,000 old numbers, and gets you blocked less.
            </>,
            <>
              <B>Bring customers in through an ad.</B> When someone taps a click-to-WhatsApp ad on a phone
              and you answer within 24 hours, Meta doesn&rsquo;t charge for your messages to them for up to 7
              days. You still pay for the ad.
            </>,
          ]}
        />
      </section>

      <section>
        <H2>What the calculator leaves out</H2>
        <P>
          It assumes your customers have Pakistani numbers, because Meta&rsquo;s rate depends on the
          customer&rsquo;s country. It ignores the volume discount on utility messages, which in Pakistan
          only starts above {metaRates.utilityListRateUpTo.toLocaleString("en")} a month. Calls and
          Meta&rsquo;s own AI agent are priced separately and are not included.
        </P>
      </section>
    </ToolPage>
  );
}
