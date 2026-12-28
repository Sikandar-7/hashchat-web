import { A, B, Bullets, GuidePage, H2, P, Table } from "@/components/article-page";
import { WindowTimeline } from "@/components/guide-figures";
import { metaRates, ratePkr } from "@/lib/content";
import { monthCost, rupees } from "@/lib/message-cost";
import { pageMeta } from "@/lib/page-meta";

/**
 * From Meta's pages, read 28 Dec 2026:
 *   service messages (4 Nov 2026): a user's message OR call starts the 24-hour
 *     timer; each new one resets it; inside it any message type, outside it
 *     only approved templates
 *   pricing (15 Dec 2026): 1,000 free service messages per number per month,
 *     no roll-over; free entry point window of up to 7 days after a
 *     click-to-WhatsApp ad on Android or iOS, once the business has replied
 *     inside the 24 hours
 *   error codes: 131047 (window closed), 131042 (payment)
 */

const DESCRIPTION =
  "When the WhatsApp 24-hour window opens and closes, what you can send after it, which replies are free, and what error 131047 means.";

export const metadata = pageMeta({
  path: "/whatsapp-24-hour-customer-service-window",
  title: "WhatsApp 24-Hour Window: What You Can Send",
  shareTitle: "The WhatsApp 24-hour window, explained with examples",
  description: DESCRIPTION,
});

const free = metaRates.freeServicePerNumber.toLocaleString("en");
const reply = ratePkr("service").toFixed(2);
const month = (service: number) =>
  rupees(monthCost({ marketing: 0, utility: 0, authentication: 0, service, numbers: 1 }).usd);

const FAQ = [
  {
    q: "Does my own reply extend the 24 hours?",
    a: "No. Only the customer can restart the timer, by writing or calling again. If you answer at hour 23 and they don't write back, the window still closes at hour 24.",
  },
  {
    q: "Does the 24-hour rule apply to the WhatsApp Business app?",
    a: "No. In the app you can write to a customer at any time, and it is free. The window is a rule of the WhatsApp Business API.",
  },
  {
    q: "What does error 131047 mean?",
    a: "More than 24 hours have passed since the customer last wrote to you, so WhatsApp refused a normal message. Send an approved template and wait for a reply. The reply opens a new window.",
  },
  {
    q: "Can I send photos, voice notes and PDFs inside the window?",
    a: "Yes. Text, photos, video, voice notes, documents, locations, lists and buttons all work while the window is open.",
  },
  {
    q: "Is a template free if I send it while the window is open?",
    a: "No. A template is charged by its category, even inside the window. If the customer has just written to you, answer with a normal message.",
  },
  {
    q: "Do automatic replies count towards the free 1,000?",
    a: `Yes. A greeting, a menu and a chatbot answer each count as one message, exactly like a reply typed by a person. After ${free} in a month on one number, each costs about PKR ${reply}.`,
  },
] as const;

export default function WindowPage() {
  return (
    <GuidePage
      slug="whatsapp-24-hour-customer-service-window"
      title="The WhatsApp 24-hour window, explained"
      lead="On the WhatsApp Business API, a customer's message gives you 24 hours to answer however you like. After that, only an approved template gets through. Most “why won't my message send” problems come down to this one rule."
      description={DESCRIPTION}
      faq={FAQ}
      next={[
        "whatsapp-business-api-pricing-pakistan",
        "whatsapp-message-template-examples",
        "whatsapp-business-api-messaging-limits",
      ]}
      fits="hashChat separates the chats that are still inside the 24 hours from the ones that have expired, and shows the time left in each chat. When a window has closed, it offers your approved templates."
      ask="Assalam o alaikum, 24 ghante wali window ke bare mein poochna tha."
    >
      <section>
        <H2>How it works</H2>
        <P>
          When a customer writes to you <B>or calls you</B> on WhatsApp, a timer of 24 hours starts for that
          customer. WhatsApp calls it the customer service window. While it is open you can send anything:
          text, photos, voice notes, documents, buttons.
        </P>
        <P>
          If they write again, the timer goes back to 24 hours. When it runs out, WhatsApp accepts only
          messages built from an approved template, and asks you to have the customer&rsquo;s{" "}
          <A href="/whatsapp-opt-in-rules">permission</A> to send them.
        </P>
        <WindowTimeline />
      </section>

      <section>
        <H2>Four ordinary situations</H2>
        <Table
          head={["What happened", "What you can send"]}
          rows={[
            [
              "Ali asks a price on Monday at 10 am. You see it on Tuesday at 9 am.",
              "A normal reply. One hour is left.",
            ],
            [
              "Same message, but you see it on Tuesday at 11 am.",
              "Only a template. Something like “Hello Ali, about your question on Monday: we have an answer for you.” When Ali replies, you can talk normally.",
            ],
            [
              "Sana orders on Friday. The parcel leaves on Monday.",
              "A template, in the utility category. Any shop that ships after a day needs one of these.",
            ],
            [
              "You want to tell 400 old customers about a sale.",
              "A marketing template. None of them have an open window.",
            ],
          ]}
        />
        <P>
          The template in the second row has to be approved before you need it. Set one up on a quiet day.
          Our <A href="/whatsapp-message-template-examples">ready templates</A> are a start.
        </P>
      </section>

      <section>
        <H2>Which replies are free</H2>
        <P>
          Replies inside the window used to be free without a limit. Since 1 October 2026 each phone
          number gets <B>{free} free replies a month</B>, and Meta charges about PKR {reply} for each one
          after that. Unused ones don&rsquo;t carry over.
        </P>
        <Table
          head={["Replies in a month, one number", "Meta charges about"]}
          rows={[
            ["800", month(800)],
            ["1,500", month(1500)],
            ["3,000", month(3000)],
            ["10,000", month(10000)],
          ]}
        />
        <P>
          Meta needs a payment method on your WhatsApp account for this. Without one, messages it would have
          to charge for don&rsquo;t go out. Our{" "}
          <A href="/tools/whatsapp-cost-calculator">cost calculator</A> adds offers and order updates to the
          sum.
        </P>
        <P>
          There is an easy saving here. People often answer in bursts: &ldquo;Hello&rdquo;, &ldquo;yes&rdquo;,
          &ldquo;available&rdquo;, &ldquo;which size?&rdquo;. That is four messages. One message with all of
          it costs a quarter as much, and the customer&rsquo;s phone buzzes once.
        </P>
      </section>

      <section>
        <H2>The longer window from an ad</H2>
        <P>
          If a customer taps a Facebook or Instagram ad that opens WhatsApp, and you answer them within the
          24 hours, Meta opens a second window. For up to <B>7 days</B> it charges nothing for your messages
          to that customer, templates included.
        </P>
        <Bullets
          items={[
            "It only starts if you answer in time. An ad that runs all night with nobody replying until the next evening wastes it.",
            "The customer has to be using WhatsApp on Android or iPhone. A click on a computer doesn't count.",
            "It doesn't change the 24-hour rule. After 24 hours without a message from them you still need a template; it just isn't charged.",
            "Meta's own AI agent is still charged.",
          ]}
        />
      </section>

      <section>
        <H2>Not losing chats to the clock</H2>
        <Bullets
          items={[
            "Answer the oldest waiting chat first, not the newest. The oldest one is closest to closing.",
            "Decide who covers Friday evening and Sunday. That is where most windows are lost.",
            "If you need time to find an answer, end your message with a question. When the customer replies, the clock starts again.",
            "Keep one approved template for late replies, in the language your customers read.",
            "A chatbot can greet people at night, but WhatsApp's policy says there must be a clear way to reach a person.",
          ]}
        />
      </section>
    </GuidePage>
  );
}
