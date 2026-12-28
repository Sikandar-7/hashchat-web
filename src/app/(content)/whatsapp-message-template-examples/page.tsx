import { A, B, Bullets, GuidePage, H2, P } from "@/components/article-page";
import { CopyButton } from "@/components/copy-button";
import { TemplateAnatomy } from "@/components/guide-figures";
import { WhatsAppBubble } from "@/components/whatsapp-bubble";
import { ratePkr } from "@/lib/content";
import { pageMeta } from "@/lib/page-meta";
import { templateExamples } from "@/lib/template-examples";

/** The templates themselves: src/lib/template-examples.ts. */

const DESCRIPTION =
  "Ten WhatsApp message templates in English and Urdu for Pakistani shops, clinics and schools: orders, COD, reminders, Eid sale. Copy, change, submit.";

export const metadata = pageMeta({
  path: "/whatsapp-message-template-examples",
  title: "WhatsApp Template Examples in English and Urdu",
  shareTitle: "10 WhatsApp message templates for Pakistan, in English and Urdu",
  description: DESCRIPTION,
});

const cost = (c: "marketing" | "utility") => `about PKR ${ratePkr(c).toFixed(2)}`;

const FAQ = [
  {
    q: "Can I use these templates word for word?",
    a: "Yes. They are ours and you are welcome to them. Submit them from your own WhatsApp Business account; approval is given per account, so a template approved for one business still has to be reviewed for yours.",
  },
  {
    q: "Can I write a template in Roman Urdu?",
    a: "Meta's list of template languages has Urdu and English but no Roman Urdu, so you would have to file it under a language it isn't written in. If you want to be safe, use Urdu script or simple English. Replies inside the 24-hour window are not templates, and there you can write any way you like.",
  },
  {
    q: "Do I need templates in the free WhatsApp Business app?",
    a: "No. Templates belong to the WhatsApp Business API. In the app you can type or save quick replies without approval.",
  },
  {
    q: "What do I put in {{1}} and {{2}}?",
    a: "Nothing, when you write the template. They are blanks that get filled for each customer when you send. Meta does ask for one sample value for each blank, so the reviewer can see what the finished message looks like.",
  },
  {
    q: "Can I add a photo or a PDF?",
    a: "Yes. The header of a template can be a photo, a video, a document or a location in place of text. A PDF of the bill suits a payment reminder; a photo suits a sale.",
  },
] as const;

export default function TemplateExamplesPage() {
  return (
    <GuidePage
      slug="whatsapp-message-template-examples"
      title="WhatsApp message templates you can copy, in English and Urdu"
      lead="Ten messages Pakistani businesses send every day, written to pass Meta's review. Copy one, change the wording to suit your shop, and submit it."
      description={DESCRIPTION}
      faq={FAQ}
      next={[
        "whatsapp-template-categories",
        "whatsapp-template-rejected",
        "how-to-send-whatsapp-broadcast-pakistan",
      ]}
      fits="hashChat lets you create templates and send them for approval, then use them in broadcasts and automatic replies from the same place your team answers customers. Meta reviews the templates and bills you directly for the messages."
      ask="Assalam o alaikum, mujhe WhatsApp templates ke bare mein poochna tha."
    >
      <section>
        <H2>Before you copy</H2>
        <P>
          On the WhatsApp Business API you can&rsquo;t simply write to a customer who hasn&rsquo;t messaged
          you in the last 24 hours. The first message has to be a <B>template</B>: fixed wording, approved by
          Meta, with blanks for names and numbers.
        </P>
        <TemplateAnatomy />
        <P>
          Each template below says whether it is <B>utility</B> ({cost("utility")} a message) or{" "}
          <B>marketing</B> ({cost("marketing")}). Choose the same one when you submit it. We ran all twenty
          versions through our <A href="/tools/whatsapp-template-checker">template checker</A> with no errors
          and no warnings.
        </P>
      </section>

      <section>
        <H2>The templates</H2>
        <ol className="mt-4 flex flex-wrap gap-2 text-sm">
          {templateExamples.map((t) => (
            <li key={t.id}>
              <a
                href={`#${t.id}`}
                className="inline-block rounded-full border border-line bg-surface-2 px-4 py-2 text-ink-muted transition hover:border-brand-sky hover:text-ink"
              >
                {t.title}
              </a>
            </li>
          ))}
        </ol>

        <div className="mt-10 space-y-14">
          {templateExamples.map((t, i) => (
            <article key={t.id} id={t.id} className="scroll-mt-24">
              <h3 className="font-display text-xl font-semibold text-ink">
                {i + 1}. {t.title}
              </h3>
              <p className="mt-1 text-sm text-ink-faint">
                {t.category === "utility" ? "Utility" : "Marketing"}, {cost(t.category)} a message
              </p>
              <div className="mt-5 grid gap-6 sm:grid-cols-2">
                <div className="flex flex-col items-start gap-3">
                  <WhatsAppBubble body={t.en.body} buttons={t.en.buttons} />
                  <CopyButton text={t.en.body} label="Copy English" />
                </div>
                <div className="flex flex-col items-start gap-3">
                  <WhatsAppBubble dir="rtl" body={t.ur.body} buttons={t.ur.buttons} />
                  <CopyButton text={t.ur.body} label="Copy Urdu" />
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                <B>The blanks:</B>{" "}
                {t.variables.map((v, n) => `{{${n + 1}}} ${v}`).join(", ")}.
              </p>
              <p className="mt-2 leading-relaxed text-ink-muted">{t.note}</p>
            </article>
          ))}
        </div>
      </section>

      <section>
        <H2>Changing them without breaking them</H2>
        <Bullets
          items={[
            "Keep words before the first blank and after the last one. A template can't begin or end with a variable.",
            "If you remove a blank, renumber the rest so they still run 1, 2, 3.",
            "Add your shop's name to the text if your WhatsApp name isn't the one customers know.",
            "Don't slip a discount into an order update. Meta will charge the whole message as marketing.",
            "Submit English and Urdu as the same template in two languages, so each customer can get the one they read.",
          ]}
        />
        <P>
          Give Meta up to 24 hours to review. If one comes back rejected, our guide to{" "}
          <A href="/whatsapp-template-rejected">rejected templates</A> covers the reasons and the appeal.
        </P>
      </section>
    </GuidePage>
  );
}
