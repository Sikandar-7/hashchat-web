import { A, B, Bullets, GuidePage, H2, P, Table } from "@/components/article-page";
import { OptInExamples } from "@/components/guide-figures";
import { pageMeta } from "@/lib/page-meta";

/**
 * From Meta's opt-in page (updated 16 Jun 2026) and WhatsApp's messaging
 * policy, both read 28 Dec 2026: the person gave you their number AND
 * permission; the wording says they are agreeing to hear from you and names
 * your business; you follow the law; opt-out requests, on or off WhatsApp,
 * are honoured. The permission can be general since Nov 2024.
 *
 * The page gives no legal advice and names no Pakistani law on purpose.
 */

const DESCRIPTION =
  "What WhatsApp counts as permission to message a customer, wording to copy for a website, a shop counter or a call, and what does not count.";

export const metadata = pageMeta({
  path: "/whatsapp-opt-in-rules",
  title: "WhatsApp Opt-In Rules, With Wording to Copy",
  shareTitle: "Permission to message customers on WhatsApp: rules and wording",
  description: DESCRIPTION,
});

const FAQ = [
  {
    q: "Do I need permission to message customers on WhatsApp?",
    a: "Yes. WhatsApp's policy says you may contact people only if they gave you their number and also agreed to receive messages from you. Having the number isn't enough.",
  },
  {
    q: "A customer wrote to me first. Is that permission?",
    a: "It lets you answer. You have 24 hours from their last message to reply. It isn't a yes to offers next month, so ask while you are talking: “Shall we send you new arrivals here on WhatsApp?”",
  },
  {
    q: "Can I use a list of numbers I bought?",
    a: "No. Those people never agreed to hear from your business. They are also the most likely to block and report you, and that lowers your quality and can get the number restricted.",
  },
  {
    q: "Does the permission have to mention WhatsApp?",
    a: "Not since November 2024. A general “you may contact me” is accepted, as long as it names your business. Mentioning WhatsApp is still better, because the customer then expects the message.",
  },
  {
    q: "What if someone says stop?",
    a: "Stop. The policy asks you to respect every request to opt out, whether it came on WhatsApp, on the phone or in the shop, and to take the person off your list.",
  },
  {
    q: "Does this apply to the free WhatsApp Business app too?",
    a: "Yes. The same policy covers the app and the API.",
  },
] as const;

export default function OptInPage() {
  return (
    <GuidePage
      slug="whatsapp-opt-in-rules"
      title="Permission to message customers on WhatsApp"
      lead="WhatsApp calls it opt-in. You need it before you send anyone an offer or an update, and asking properly takes one sentence. This page has the rules and the sentence."
      description={DESCRIPTION}
      faq={FAQ}
      next={[
        "how-to-send-whatsapp-broadcast-pakistan",
        "whatsapp-number-banned",
        "whatsapp-message-template-examples",
      ]}
      fits="In hashChat you can keep the permission with the contact: a tag such as “agreed to offers” and your own fields for the date and place. You then send a broadcast to the people with that tag and nobody else."
      ask="Assalam o alaikum, customers se permission lene ke bare mein poochna tha."
    >
      <section>
        <H2>The rule in two lines</H2>
        <P>You may message someone on WhatsApp when both of these are true:</P>
        <Bullets
          items={[
            "They gave you their mobile number themselves.",
            "They agreed to receive messages from your business.",
          ]}
        />
        <P>
          Meta leaves the method to you. It can be a tick on a website, an SMS, a phone call or a signature
          on paper. The wording has three jobs: say that the person is agreeing to hear from you,{" "}
          <B>give the name of your business</B>, and follow the law where you and your customer are.
        </P>
        <OptInExamples />
      </section>

      <section>
        <H2>Wording you can copy</H2>
        <P>Put your shop&rsquo;s name in place of Hina Boutique.</P>
        <Table
          head={["Where", "What to say"]}
          rows={[
            [
              "Website checkout, beside an empty box",
              "“Send me order updates and offers from Hina Boutique on WhatsApp. I can reply STOP at any time.”",
            ],
            [
              "At the counter",
              "“May we send you our new stock on WhatsApp? It's one or two messages a month, and you can stop it whenever you like.”",
            ],
            [
              "On the phone",
              "“I'll send the order details on WhatsApp from Hina Boutique. Would you also like to hear about our sales there?”",
            ],
            [
              "At the end of a chat",
              "“Would you like us to message you here when new suits arrive? Reply YES and we will.”",
            ],
            [
              "On a printed form",
              "“Hina Boutique may message me on WhatsApp about: ☐ my orders ☐ new stock and sales.”",
            ],
          ]}
        />
        <P>
          Order updates and offers are two questions, and it pays to ask them separately. Many people want to
          know where their parcel is and don&rsquo;t want the sale. If you ask only once, those people will
          block you after the first offer.
        </P>
      </section>

      <section>
        <H2>What does not count</H2>
        <Bullets
          items={[
            <>
              <B>A bought or shared list</B>, including one from a supplier or a friend&rsquo;s shop. They
              agreed to nothing with your name on it.
            </>,
            <>
              <B>Numbers copied</B> from a WhatsApp group, a Facebook comment, an online advert or a shop signboard.
            </>,
            <>
              <B>A number saved in your phone.</B> It shows you know the person. It doesn&rsquo;t show they
              agreed.
            </>,
            <>
              <B>A box that is already ticked</B>, or a line hidden in the terms. The customer has to see what
              they are agreeing to.
            </>,
            <>
              <B>An old sale.</B> If someone bought from you two years ago and never said yes to messages, ask
              the next time they visit or write.
            </>,
          ]}
        />
      </section>

      <section>
        <H2>Keep a small record</H2>
        <P>
          WhatsApp says you are responsible for having the permission. If a customer complains, you want to
          answer with a date and not a guess. Four things are enough:
        </P>
        <Bullets
          items={[
            "Name and number.",
            "The date they agreed.",
            "Where: website, counter, phone, chat.",
            "What they agreed to: order updates, offers or both.",
          ]}
        />
        <P>
          A notebook works for a small shop. A sheet with these columns is better, because you can import it
          later as contacts.
        </P>
      </section>

      <section>
        <H2>Letting people leave</H2>
        <P>
          Every message you send competes with one button: Block. Give people something easier. Put a
          &ldquo;Stop promotions&rdquo; button on every offer, or a line that says &ldquo;Reply STOP if you
          don&rsquo;t want these&rdquo;. When someone uses it, take them off the offers list the same day and
          keep sending the order updates they need.
        </P>
        <P>
          WhatsApp also gives customers its own switch for marketing messages from a business. When someone
          has used it, your offer to them fails with error 131050. Trying again doesn&rsquo;t help, so remove
          that number from your list.
        </P>
        <P>
          It is worth doing for your own sake. Blocks and reports lower your quality, and WhatsApp limits
          businesses whose quality stays low. See{" "}
          <A href="/whatsapp-business-api-messaging-limits">how the daily limit works</A> and{" "}
          <A href="/whatsapp-number-banned">why numbers get banned</A>.
        </P>
      </section>

      <section>
        <H2>If you already have a list</H2>
        <P>
          Don&rsquo;t send a big &ldquo;do you agree?&rdquo; message to all of it. Under the policy you would
          need permission to send that one too. Start with the customers you are sure about, and ask the
          others when they next write, call or walk in. A short list of
          people who said yes is worth more than a long one of people who didn&rsquo;t.
        </P>
        <P>
          This page explains WhatsApp&rsquo;s rules. It is not legal advice. If you handle sensitive
          information, such as patients&rsquo; records, ask a lawyer about the law as well.
        </P>
      </section>
    </GuidePage>
  );
}
