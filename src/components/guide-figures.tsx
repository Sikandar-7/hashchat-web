import { Check, MessageCircle, Smartphone, Users, X } from "lucide-react";

import { Figure } from "@/components/guide-parts";
import { WhatsAppBubble } from "@/components/whatsapp-bubble";
import { metaLimits, metaRates, ratePkr } from "@/lib/content";

/**
 * One diagram per guide, drawn in HTML so the words in it can be read by
 * everyone (and by search engines), and stay sharp at any size. Numbers come
 * from src/lib/content.ts where the guides' own numbers do.
 */

const n = (v: number) => v.toLocaleString("en");

/** Meta's four rates side by side (pricing guide). */
export function RateBars() {
  const rows = [
    { label: "Marketing", note: "offers and broadcasts", v: ratePkr("marketing"), color: "bg-brand-indigo" },
    { label: "Utility", note: "order updates, reminders", v: ratePkr("utility"), color: "bg-brand-sky" },
    { label: "Authentication", note: "one-time codes", v: ratePkr("authentication"), color: "bg-brand-sky" },
    { label: "Service", note: "replies after the free 1,000", v: ratePkr("service"), color: "bg-brand-teal" },
  ];
  const max = rows[0].v;
  return (
    <Figure
      caption={
        <>
          Meta&rsquo;s charge for one delivered message to a Pakistani number, at PKR{" "}
          {metaRates.pkrPerUsd} to the dollar. One offer costs about as much as three order updates.
        </>
      }
    >
      <ul className="space-y-4">
        {rows.map((r) => (
          <li key={r.label}>
            <div className="flex items-baseline justify-between gap-4 text-sm">
              <span className="text-ink">
                {r.label} <span className="text-ink-faint">{r.note}</span>
              </span>
              <span className="shrink-0 font-semibold text-ink">PKR {r.v.toFixed(2)}</span>
            </div>
            <div className="mt-2 h-3 rounded-full bg-surface-2">
              <div className={`h-3 rounded-full ${r.color}`} style={{ width: `${(r.v / max) * 100}%` }} />
            </div>
          </li>
        ))}
      </ul>
    </Figure>
  );
}

/** 250 to unlimited (messaging limits, broadcast). */
export function LimitLadder() {
  const steps = [
    { v: n(metaLimits.unverified), how: "New portfolio", h: 16 },
    { v: n(metaLimits.verified), how: "Business verified", h: 32 },
    { v: n(metaLimits.ladder[0]), how: "Meta decides", h: 52 },
    { v: n(metaLimits.ladder[1]), how: "Meta decides", h: 76 },
    { v: "Unlimited", how: "Meta decides", h: 100 },
  ];
  return (
    <Figure caption="How many different people a business can start a chat with in 24 hours. Only the step from 250 to 2,000 is in your hands; Meta decides the ones after it.">
      <ol className="grid h-60 grid-cols-5 items-end gap-2 sm:gap-4">
        {steps.map((s, i) => (
          <li key={s.v} className="flex h-full flex-col justify-end text-center">
            <span className="text-xs font-semibold text-ink sm:text-base">{s.v}</span>
            <span className="mb-2 text-[11px] leading-tight text-ink-faint sm:text-xs">{s.how}</span>
            <span
              aria-hidden
              className={`rounded-t-lg ${i < 2 ? "bg-brand-sky" : "bg-brand-teal"}`}
              style={{ height: `${s.h * 0.62}%` }}
            />
          </li>
        ))}
      </ol>
    </Figure>
  );
}

/** What a customer's message opens, hour by hour (24-hour window). */
export function WindowTimeline() {
  return (
    <Figure caption="The window belongs to one customer. Each new message from them starts the 24 hours again, so a live conversation never runs out.">
      <div className="space-y-8">
        <div>
          <p className="text-sm font-medium text-ink">The customer writes once</p>
          <div className="mt-3 grid grid-cols-[2fr_1fr] gap-1 text-center text-xs sm:text-sm">
            <span className="rounded-s-lg bg-brand-teal/25 px-2 py-3 text-ink">
              Hours 0 to 24: reply with anything
            </span>
            <span className="rounded-e-lg bg-surface-2 px-2 py-3 text-ink-muted">After: templates only</span>
          </div>
        </div>
        <div>
          <p className="text-sm font-medium text-ink">The customer writes again at hour 20</p>
          <div className="mt-3 grid grid-cols-[1.7fr_2fr_0.9fr] gap-1 text-center text-xs sm:text-sm">
            <span className="rounded-s-lg bg-brand-teal/25 px-2 py-3 text-ink">Hours 0 to 20</span>
            <span className="bg-brand-teal/25 px-2 py-3 text-ink">24 more hours, from hour 20</span>
            <span className="rounded-e-lg bg-surface-2 px-2 py-3 text-ink-muted">Templates</span>
          </div>
        </div>
        <div>
          <p className="text-sm font-medium text-ink">
            The customer comes from a click-to-WhatsApp ad, and you answer in time
          </p>
          <div className="mt-3 grid grid-cols-[1fr_3.6fr] gap-1 text-center text-xs sm:text-sm">
            <span className="rounded-s-lg bg-brand-teal/25 px-2 py-3 text-ink">You reply</span>
            <span className="rounded-e-lg bg-brand-sky/20 px-2 py-3 text-ink">
              Up to 7 days in which Meta charges nothing
            </span>
          </div>
        </div>
      </div>
    </Figure>
  );
}

/** The parts of a template, named (template rejected, template examples). */
export function TemplateAnatomy() {
  const parts = [
    { name: "Header", rule: "Optional. Up to 60 characters and one variable, or a photo, video, document or location." },
    { name: "Body", rule: "The only part you must have. Up to 1,024 characters." },
    { name: "Variables", rule: "The blue blanks. Numbered from 1, never first or last in the message." },
    { name: "Footer", rule: "Optional. Up to 60 characters, no variables." },
    { name: "Buttons", rule: "Optional. Up to 10, with labels of up to 40 characters." },
  ];
  return (
    <Figure caption="A template and its parts. The limits are Meta's.">
      <div className="flex flex-col gap-8 sm:flex-row sm:items-center">
        <div className="sm:w-1/2">
          <WhatsAppBubble
            header="Your order is on its way"
            body={"Hello {{1}}, your order {{2}} has left our shop and should reach you by {{3}}. Please keep the cash ready for the rider."}
            footer="Reply here if the address has changed"
            buttons={["Track my order", "Change address"]}
          />
        </div>
        <dl className="space-y-3 text-sm sm:w-1/2">
          {parts.map((p) => (
            <div key={p.name}>
              <dt className="font-semibold text-ink">{p.name}</dt>
              <dd className="leading-relaxed text-ink-muted">{p.rule}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Figure>
  );
}

/** The same order, once as utility and once as marketing (categories). */
export function CategoryPair() {
  return (
    <Figure caption="Both messages are about the same order. The second one adds an offer, so Meta counts all of it as marketing.">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-brand-teal">
            <Check className="size-4" aria-hidden /> Utility, about PKR {ratePkr("utility").toFixed(2)}
          </p>
          <WhatsAppBubble body={"Hello {{1}}, your order {{2}} was delivered today. Thank you for shopping with us."} />
        </div>
        <div>
          <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-brand-sky">
            <MessageCircle className="size-4" aria-hidden /> Marketing, about PKR{" "}
            {ratePkr("marketing").toFixed(2)}
          </p>
          <WhatsAppBubble body={"Hello {{1}}, your order {{2}} was delivered today. Use code EID10 for 10% off your next one."} />
        </div>
      </div>
    </Figure>
  );
}

/** One number, two places (coexistence). */
export function CoexistenceFigure() {
  const side = "flex-1 rounded-2xl border border-line bg-surface-2 p-5";
  return (
    <Figure caption="With coexistence the owner keeps the app and the team gets an inbox. Both show the same one-to-one chats.">
      <div className="flex flex-col items-stretch gap-4 sm:flex-row sm:items-center">
        <div className={side}>
          <Smartphone className="size-6 text-brand-teal" aria-hidden />
          <p className="mt-3 font-semibold text-ink">WhatsApp Business app</p>
          <p className="mt-1 text-sm leading-relaxed text-ink-muted">
            The owner&rsquo;s phone. Messages sent here stay free. Group chats stay here only.
          </p>
        </div>
        <p className="shrink-0 text-center text-sm font-medium text-brand-sky">
          same number,
          <br />
          same chats
        </p>
        <div className={side}>
          <Users className="size-6 text-brand-sky" aria-hidden />
          <p className="mt-3 font-semibold text-ink">Team inbox on the API</p>
          <p className="mt-1 text-sm leading-relaxed text-ink-muted">
            Everyone else, each with a login. Broadcasts and automatic replies go out from here, at
            Meta&rsquo;s rates.
          </p>
        </div>
      </div>
    </Figure>
  );
}

/** Three questions that settle app or API (API vs app). */
export function AppOrApi() {
  const rows = [
    "Do two or more people need to answer the same number, each from their own login?",
    "Do you want to message people who have not saved your number?",
    "Do you want replies, reminders or order updates to go out by themselves?",
  ];
  return (
    <Figure caption="No to all three: stay on the free app. Yes to one or more: the API is worth its cost.">
      <ol className="space-y-3">
        {rows.map((q, i) => (
          <li
            key={q}
            className="flex flex-col gap-3 rounded-xl border border-line bg-surface-2 p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <span className="text-ink">
              {i + 1}. {q}
            </span>
            <span className="flex shrink-0 gap-2 text-xs font-medium">
              <span className="rounded-full bg-surface px-3 py-1 text-ink-muted">No: app</span>
              <span className="rounded-full bg-brand-teal/20 px-3 py-1 text-brand-teal">Yes: API</span>
            </span>
          </li>
        ))}
      </ol>
    </Figure>
  );
}

/** Meta's enforcement on the API, step by step (number banned). */
export function EnforcementSteps() {
  const steps = [
    { t: "Warning", d: "Nothing stops yet" },
    { t: "1 or 3 days", d: "No templates" },
    { t: "5, 7 or 30 days", d: "No messages at all" },
    { t: "Account lock", d: "Until an appeal is won" },
    { t: "Disabled", d: "For good" },
  ];
  return (
    <Figure caption="Meta's steps for repeated violations on the API. Severe harm, such as scams, skips straight to the end.">
      <ol className="grid gap-2 sm:grid-cols-5">
        {steps.map((s, i) => (
          <li
            key={s.t}
            className="rounded-xl p-4"
            style={{ background: `color-mix(in oklab, #e5484d ${i * 9 + 5}%, var(--color-surface-2))` }}
          >
            <p className="text-xs text-ink-muted">Step {i + 1}</p>
            <p className="mt-1 font-semibold text-ink">{s.t}</p>
            <p className="mt-1 text-sm leading-snug text-ink-muted">{s.d}</p>
          </li>
        ))}
      </ol>
    </Figure>
  );
}

/** File sizes to scale (media limits). */
export function SizeBars() {
  const rows = [
    { label: "Photo", mb: 5 },
    { label: "Video", mb: 16 },
    { label: "Voice note or audio", mb: 16 },
    { label: "Document", mb: 100 },
  ];
  return (
    <Figure caption="The largest file of each kind Meta accepts from a business, drawn to scale. A video too big to send as a video often fits as a document.">
      <ul className="space-y-4">
        {rows.map((r) => (
          <li key={r.label}>
            <div className="flex items-baseline justify-between gap-4 text-sm">
              <span className="text-ink">{r.label}</span>
              <span className="font-semibold text-ink">{r.mb} MB</span>
            </div>
            <div className="mt-2 h-3 rounded-full bg-surface-2">
              <div className="h-3 rounded-full bg-brand-sky" style={{ width: `${r.mb}%` }} />
            </div>
          </li>
        ))}
      </ul>
    </Figure>
  );
}

/** A name as it looks at the top of a chat, good and refused (display names). */
export function NameExamples() {
  const rows = [
    { name: "Hina Boutique", ok: true, why: "The business's own name" },
    { name: "Hina Boutique Lahore", ok: true, why: "The name plus the city" },
    { name: "Boutique", ok: false, why: "A generic word alone" },
    { name: "Hina Boutique 50% OFF", ok: false, why: "Advertising in the name" },
  ];
  return (
    <Figure caption="How a name reads at the top of a chat, and why two of these four would be refused. The shop is made up.">
      <ul className="grid gap-3 sm:grid-cols-2">
        {rows.map((r) => (
          <li key={r.name} className="flex items-center gap-3 rounded-xl border border-line bg-surface-2 p-3">
            <span
              aria-hidden
              className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-indigo/40 font-semibold text-ink"
            >
              {r.name[0]}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-semibold text-ink">{r.name}</span>
              <span className="block text-sm text-ink-muted">{r.why}</span>
            </span>
            {r.ok ? (
              <Check className="size-5 shrink-0 text-brand-teal" aria-label="Accepted" />
            ) : (
              <X className="size-5 shrink-0 text-[#ff8589]" aria-label="Refused" />
            )}
          </li>
        ))}
      </ul>
    </Figure>
  );
}

/** Permission asked at a checkout and at a counter (opt-in). */
export function OptInExamples() {
  return (
    <Figure caption="Two places to ask, both naming the shop and saying what will be sent. The box starts empty, so the tick is the customer's own.">
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="rounded-xl border border-line bg-surface-2 p-5">
          <p className="text-sm text-ink-faint">On your website&rsquo;s checkout</p>
          <p className="mt-3 rounded-lg border border-line bg-surface px-3 py-2 text-sm text-ink-muted">
            0300 1234567
          </p>
          <p className="mt-3 flex gap-3 text-sm leading-relaxed text-ink">
            <span aria-hidden className="mt-1 size-4 shrink-0 rounded border-2 border-ink-faint" />
            Send me order updates and offers from Hina Boutique on WhatsApp. I can reply STOP at any
            time.
          </p>
        </div>
        <div className="rounded-xl border border-line bg-surface-2 p-5">
          <p className="text-sm text-ink-faint">On a card at the counter</p>
          <p className="mt-3 text-sm leading-relaxed text-ink">
            Hina Boutique may message me on WhatsApp about new stock and sales.
          </p>
          <dl className="mt-4 space-y-3 text-sm text-ink-muted">
            {["Name", "WhatsApp number", "Date and signature"].map((f) => (
              <div key={f} className="flex items-end gap-3">
                <dt className="shrink-0">{f}</dt>
                <dd aria-hidden className="flex-1 border-b border-ink-faint/60" />
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Figure>
  );
}

/** What has to be true before Meta will look at a badge request (green tick). */
export function BadgeChecklist() {
  const rows = [
    { t: "The number is on the WhatsApp Business Platform", d: "For at least 30 days. Business app numbers can't apply." },
    { t: "The business is verified with Meta", d: "Registration documents, in Meta's Business settings." },
    { t: "The display name is approved", d: "The name customers see, checked against Meta's naming rules." },
    { t: "The account follows the messaging policy", d: "Permission before messages, nothing prohibited." },
  ];
  return (
    <Figure caption="Meta's four written conditions for asking. Meeting them lets you apply. It does not oblige Meta to say yes.">
      <ul className="grid gap-3 sm:grid-cols-2">
        {rows.map((r) => (
          <li key={r.t} className="flex gap-3 rounded-xl border border-line bg-surface-2 p-4">
            <Check className="mt-0.5 size-5 shrink-0 text-brand-teal" aria-hidden />
            <span>
              <span className="block font-semibold text-ink">{r.t}</span>
              <span className="mt-1 block text-sm leading-relaxed text-ink-muted">{r.d}</span>
            </span>
          </li>
        ))}
      </ul>
    </Figure>
  );
}
