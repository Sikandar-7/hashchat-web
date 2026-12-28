import { A, B, Bullets, GuidePage, H2, P, Table } from "@/components/article-page";
import { BadgeChecklist } from "@/components/guide-figures";
import { pageMeta } from "@/lib/page-meta";

/**
 * Rewritten 28 Dec 2026. Meta's Official Business Account page changed on 21
 * Dec 2026: it lists four conditions (messaging policy, 30 days on the
 * platform, business verification, approved display name), a 30-day wait
 * after a refusal, and no longer says anything about press coverage or
 * notability, which this guide used to build on. WhatsApp's help page on
 * verified accounts says a Meta Verified or Meta One subscription doesn't
 * guarantee the badge.
 */

const DESCRIPTION =
  "What the WhatsApp verified badge is, Meta's four conditions for requesting it, why paying for Meta Verified doesn't guarantee it, and who can't get it.";

export const metadata = pageMeta({
  path: "/whatsapp-green-tick-verification-pakistan",
  title: "WhatsApp Green Tick in Pakistan: What It Takes",
  shareTitle: "WhatsApp green tick in Pakistan: what it actually takes",
  description: DESCRIPTION,
});

const FAQ = [
  {
    q: "Do I need the green tick to use the WhatsApp Business API?",
    a: "No. Sending, broadcasts, automatic replies and a shared team inbox all work without it. Business verification and an approved display name matter far more, and both are in your hands.",
  },
  {
    q: "Can I buy the green tick from a provider?",
    a: "No. Meta decides, and no platform, reseller or agency takes part in that decision. A provider can help you fill in the request. One that guarantees the result is promising something it doesn't control.",
  },
  {
    q: "Why is the badge blue now?",
    a: "Meta moved to one badge colour across its apps in 2024, so the WhatsApp badge is now a blue check. People still search for “green tick”, which is why this page uses the name.",
  },
  {
    q: "Do I need newspaper articles about my business?",
    a: "Meta's current page doesn't ask for them. For years the advice, including an earlier version of this page, was that a business had to be widely covered in the press. The conditions published on 21 December 2026 don't mention it. Meta doesn't say how it chooses between businesses that meet them, so coverage may still help, but it isn't on the list.",
  },
  {
    q: "What happens if Meta refuses?",
    a: "You can send a new request after 30 days. A refusal doesn't affect your number: messages, templates and limits carry on as before.",
  },
  {
    q: "Does Meta Verified give me the tick?",
    a: "Not automatically. Meta Verified is a paid monthly subscription with several benefits, one of which is the chance to apply for a badge. WhatsApp says plainly that subscribing doesn't guarantee one.",
  },
] as const;

export default function GreenTickPage() {
  return (
    <GuidePage
      slug="whatsapp-green-tick-verification-pakistan"
      title="The WhatsApp green tick, honestly"
      lead="Nobody can sell it to you, you don't need it to use the API, and it hasn't been green since 2024. Here is what the badge is, what Meta asks for, and what to do first."
      description={DESCRIPTION}
      faq={FAQ}
      next={[
        "whatsapp-business-display-name-rules",
        "whatsapp-business-api-messaging-limits",
        "whatsapp-business-api-pakistan",
      ]}
      fits="We don't sell the badge, because nobody can. hashChat connects your number to the API and we walk you through business verification and the display name, which are the two conditions that take the most work. The request itself goes from your own Meta account."
      ask="Assalam o alaikum, green tick aur business verification ke bare mein poochna tha."
    >
      <section>
        <H2>The short answer</H2>
        <P>
          The tick marks an <B>Official Business Account</B>: a phone number that Meta has confirmed belongs
          to a genuine business. You request it from your own Meta account, for free. Meta looks at it
          and says yes or no.
        </P>
        <P>
          You can ask once you meet four conditions. They aren&rsquo;t difficult, but they take time: at
          least 30 days on the API, for a start.
        </P>
        <BadgeChecklist />
      </section>

      <section>
        <H2>Three things people call &ldquo;verification&rdquo;</H2>
        <P>Most confusion comes from mixing these up. The first two are paperwork. The third is a decision.</P>
        <Table
          head={["", "What it is", "Who decides", "Do you need it?"]}
          rows={[
            [
              "Business verification",
              "Meta confirms your business is registered, from the documents you upload.",
              "You supply the papers, Meta checks them.",
              "Not to start. It raises your daily limit from 250 people to 2,000.",
            ],
            [
              "Display name approval",
              "Meta checks the name customers see against its naming rules.",
              "You choose the name, Meta approves it.",
              "Yes, if you want your name and not your number at the top of the chat.",
            ],
            [
              "The badge",
              "The check beside your name, for an Official Business Account.",
              "Meta alone.",
              "No.",
            ],
          ]}
        />
      </section>

      <section>
        <H2>How to request it</H2>
        <Bullets
          items={[
            "Open WhatsApp Manager and choose your phone number on the Overview page.",
            "Go to Profile, then Official business account.",
            "Press Submit request and fill in what Meta asks for.",
            "Wait for the notification with the answer. If it is a no, you can try again after 30 days.",
          ]}
        />
        <P>
          If you meet the conditions and the option isn&rsquo;t there, Meta says to ask your provider or its
          support team whether you are eligible.
        </P>
        <P>
          Some numbers can&rsquo;t get it at all: test numbers, numbers belonging to a company&rsquo;s
          employees, and numbers that are only on the free WhatsApp Business app.
        </P>
      </section>

      <section>
        <H2>What about Meta Verified?</H2>
        <P>
          This is a paid monthly subscription that some WhatsApp Business users are offered. It includes
          account support, protection against people copying your account, and the option to apply for a
          verified badge.
        </P>
        <P>
          WhatsApp&rsquo;s help page describes three outcomes after you subscribe: you are verified
          automatically, you are asked for documents, or you get the subscription without any way to be
          verified. In all three you keep paying. So read what your own account offers before you subscribe,
          and don&rsquo;t subscribe for the badge alone.
        </P>
        <P>
          The badge can also be taken away. Meta may ask for an identity check later, and if that isn&rsquo;t
          completed the badge goes.
        </P>
      </section>

      <section>
        <H2>What the badge changes, and what it doesn&rsquo;t</H2>
        <Bullets
          items={[
            <>
              <B>It helps people find you.</B> Meta says only Official Business Accounts appear when someone
              searches for a business inside WhatsApp. Without it, a customer has to have your number or a{" "}
              <A href="/tools/whatsapp-link-generator">link</A>.
            </>,
            <>
              <B>It reassures strangers.</B> That is worth something to a bank or an airline whose name gets
              copied. It matters less to a shop whose customers already know it.
            </>,
            <>
              <B>It doesn&rsquo;t raise your limits,</B> lower your message prices or protect the number from
              a ban.
            </>,
          ]}
        />
      </section>

      <section>
        <H2>What to do first</H2>
        <P>This order works whether or not you ever ask for the badge:</P>
        <Bullets
          items={[
            <>
              <B>Verify the business.</B> Use the exact name on your registration documents.
            </>,
            <>
              <B>Get the display name approved.</B> It should be the name on your shop or website. Our guide
              to <A href="/whatsapp-business-display-name-rules">display name rules</A> covers the usual
              refusals.
            </>,
            <>
              <B>Send clean messages for a month.</B> Only to people who{" "}
              <A href="/whatsapp-opt-in-rules">agreed to hear from you</A>. A policy violation counts against
              the request.
            </>,
            <>
              <B>Then request the badge,</B> knowing the answer may be no.
            </>,
          ]}
        />
      </section>

      <section>
        <H2>&ldquo;Green tick guaranteed&rdquo; is a warning sign</H2>
        <P>
          You will see this in advertisements. The person selling it doesn&rsquo;t make the decision. At best
          they will press the same Submit button that is in your own account. At worst they will take the
          money and tell you that Meta refused.
        </P>
        <P>
          Ask two questions before you pay anyone: is the WhatsApp Business account in my name, and what
          happens to my money if Meta says no?
        </P>
      </section>
    </GuidePage>
  );
}
