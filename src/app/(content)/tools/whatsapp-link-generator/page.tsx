import { A, B, Bullets, H2, P, Table, ToolPage } from "@/components/article-page";
import { LinkGenerator } from "@/components/tools/link-generator";
import { pageMeta } from "@/lib/page-meta";

/**
 * The link format is WhatsApp's own (faq.whatsapp.com/5913398998672934, read
 * 28 Dec 2026). The advice on where to use a link and how to print the code
 * is ours.
 */

const DESCRIPTION =
  "Make a wa.me link and QR code for your WhatsApp number, with your message already typed. Free, no sign-up, and it accepts numbers written as 0300.";

export const metadata = pageMeta({
  path: "/tools/whatsapp-link-generator",
  title: "WhatsApp Link and QR Code Maker (Free)",
  shareTitle: "WhatsApp link and QR code maker for your shop",
  description: DESCRIPTION,
  type: "website",
});

const FAQ = [
  {
    q: "Does the customer need to save my number first?",
    a: "No. That is what the link is for: tapping it opens a chat with you straight away, on the phone or on WhatsApp Web.",
  },
  {
    q: "Does this work with the free WhatsApp Business app?",
    a: "Yes. It works with any number that has an active WhatsApp account: personal WhatsApp, the Business app or the API.",
  },
  {
    q: "Will the link or the QR code expire?",
    a: "No. The code is just your link drawn as squares, and the link is just your number. Both work for as long as the number is on WhatsApp. If you change your number you need a new code.",
  },
  {
    q: "Can I see how many people used my link?",
    a: "Not from a plain wa.me link. The simple way is to give each place its own opening message, such as “I saw your card at the shop”, and count which one arrives.",
  },
  {
    q: "Do you keep my number?",
    a: "No. The link and the code are made inside your browser and nothing is sent to us.",
  },
] as const;

export default function LinkGeneratorPage() {
  return (
    <ToolPage
      slug="whatsapp-link-generator"
      title="WhatsApp link and QR code maker"
      lead="Type your number the way you normally write it. You get a link that opens a chat with you, and a QR code to print."
      description={DESCRIPTION}
      tool={<LinkGenerator />}
      faq={FAQ}
      sources={[
        {
          name: "WhatsApp: How to use click to chat",
          url: "https://faq.whatsapp.com/5913398998672934",
        },
      ]}
      next={[
        "whatsapp-business-api-vs-business-app",
        "whatsapp-shared-inbox-multiple-users",
        "whatsapp-24-hour-customer-service-window",
      ]}
    >
      <section>
        <H2>How the link works</H2>
        <P>
          WhatsApp gives every number its own web address: <B>wa.me/</B> followed by the full number with
          the country code. Pakistan&rsquo;s code is 92, and it takes the place of the first zero. So 0300
          1234567 becomes wa.me/923001234567.
        </P>
        <P>
          That zero is the usual reason a link doesn&rsquo;t open. WhatsApp asks for no zeroes in front, no
          plus sign, no brackets and no dashes:
        </P>
        <Table
          head={["What people write", "What happens", "What it should be"]}
          rows={[
            ["wa.me/03001234567", "The country code is missing", "wa.me/923001234567"],
            ["wa.me/+92 300 1234567", "Plus sign and spaces", "wa.me/923001234567"],
            ["wa.me/9203001234567", "The zero is still there", "wa.me/923001234567"],
          ]}
        />
        <P>The tool above fixes all three for you.</P>
      </section>

      <section>
        <H2>Write the customer&rsquo;s first message for them</H2>
        <P>
          Many people open a chat, don&rsquo;t know how to begin, and close it. A message that is already
          typed solves that. Write it in the customer&rsquo;s voice, since it is the customer who sends it:
        </P>
        <Bullets
          items={[
            <>
              <B>On a product page:</B> &ldquo;Assalam o alaikum, is the blue three-piece suit
              available?&rdquo;
            </>,
            <>
              <B>On an Instagram profile:</B> &ldquo;I found you on Instagram. Please send me today&rsquo;s
              prices.&rdquo;
            </>,
            <>
              <B>On a receipt:</B> &ldquo;I have a question about my order.&rdquo;
            </>,
          ]}
        />
        <P>
          Use a different sentence in each place. When a message arrives you will know where that customer
          came from before you reply.
        </P>
      </section>

      <section>
        <H2>Where to use it</H2>
        <Bullets
          items={[
            "In the link field of your Instagram and TikTok profiles, and on your Facebook page.",
            "In your Google Business Profile, where people look for a shop's phone number.",
            "On your website, behind a button that says “Chat on WhatsApp”.",
            "As a printed code on the counter, the shop door, delivery bags and visiting cards.",
          ]}
        />
      </section>

      <section>
        <H2>Printing the QR code</H2>
        <Bullets
          items={[
            <>
              Give the printer the <B>SVG</B> file. It stays sharp at any size. Use the PNG for WhatsApp,
              Instagram and Word files.
            </>,
            "Print it at least 3 cm wide on a card or bag, and much larger on a poster people read from a distance.",
            "Leave the white border around it. Phones use that border to find the code.",
            "Keep it dark on a light background. Many phones can't read a white code on a dark one.",
            "Short messages make simpler codes that scan faster.",
            "Scan the first printed copy with two different phones before you print five hundred.",
          ]}
        />
      </section>

      <section>
        <H2>When one link brings too many chats</H2>
        <P>
          A link on a busy page can fill one phone quickly. The free WhatsApp Business app allows one phone
          and up to four linked devices, which is enough for many shops. If chats still get missed, read{" "}
          <A href="/whatsapp-shared-inbox-multiple-users">
            how several people can answer the same number
          </A>
          .
        </P>
      </section>
    </ToolPage>
  );
}
