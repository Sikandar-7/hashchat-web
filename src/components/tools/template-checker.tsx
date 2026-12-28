"use client";

import { CircleCheck, CircleX, Lightbulb, TriangleAlert } from "lucide-react";
import { useState } from "react";

import { buttonClass, Field, inputClass } from "@/components/tools/field";
import { WhatsAppBubble } from "@/components/whatsapp-bubble";
import {
  checkTemplate,
  fillSamples,
  lengthOf,
  LIMITS,
  variablesIn,
  type Level,
  type TemplateDraft,
} from "@/lib/template-check";

const LOOK: Record<Level, { icon: typeof CircleX; color: string; name: string }> = {
  error: { icon: CircleX, color: "text-[#ff8589]", name: "Fix this" },
  warning: { icon: TriangleAlert, color: "text-[#f3c14b]", name: "Look again" },
  tip: { icon: Lightbulb, color: "text-brand-sky", name: "Good to know" },
};

/** A bad one on purpose: it shows what the checker catches. */
const EXAMPLE = {
  category: "utility" as const,
  header: "",
  body: "{{1}}, your order {{3}} is confirmed! Get 20% off your next order today. Pay to {{2}}",
  footer: "",
  buttons: "",
};

const EMPTY = { category: "utility" as TemplateDraft["category"], header: "", body: "", footer: "", buttons: "" };

export function TemplateChecker() {
  const [draft, setDraft] = useState(EMPTY);
  const [samples, setSamples] = useState<Record<string, string>>({});
  const set = (part: Partial<typeof EMPTY>) => setDraft((d) => ({ ...d, ...part }));

  const buttons = draft.buttons.split("\n").map((b) => b.trim()).filter(Boolean);
  const findings = checkTemplate({ ...draft, buttons });
  const errors = findings.filter((f) => f.level === "error").length;
  const warnings = findings.filter((f) => f.level === "warning").length;
  const names = [...new Set(variablesIn(`${draft.header}\n${draft.body}`))].filter(Boolean).slice(0, 12);
  const started = draft.body.trim() !== "";
  const urdu = /[؀-ۿ]/.test(draft.body);

  const verdict = !started
    ? "Type or paste a message to check it."
    : errors > 0
      ? `${errors} ${errors === 1 ? "thing" : "things"} Meta would reject`
      : warnings > 0
        ? `Nothing broken, but ${warnings} ${warnings === 1 ? "thing needs" : "things need"} a second look`
        : "No problems found";

  const count = (text: string, max: number) => `${lengthOf(text.trim())} / ${max.toLocaleString("en")}`;

  return (
    <div className="grid gap-8 rounded-2xl border border-line bg-surface/60 p-5 sm:p-8 lg:grid-cols-2">
      <div className="space-y-5">
        <fieldset>
          <legend className="text-sm font-medium text-ink">What is the message for?</legend>
          <div className="mt-2 grid gap-3 sm:grid-cols-2">
            {(
              [
                ["utility", "Utility", "An order, a payment, an appointment"],
                ["marketing", "Marketing", "An offer, news, an invitation"],
              ] as const
            ).map(([value, label, hint]) => (
              <label
                key={value}
                className="flex cursor-pointer gap-3 rounded-xl border border-line bg-surface-2 p-4 has-[:checked]:border-brand-sky"
              >
                <input
                  type="radio"
                  name="template-category"
                  value={value}
                  checked={draft.category === value}
                  onChange={() => set({ category: value })}
                  className="mt-1 size-4 accent-[#48a8f0]"
                />
                <span>
                  <span className="block text-sm font-semibold text-ink">{label}</span>
                  <span className="block text-sm text-ink-muted">{hint}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <Field
          id="tpl-header"
          label="Header (optional)"
          aside={count(draft.header, LIMITS.header)}
        >
          <input
            id="tpl-header"
            dir="auto"
            value={draft.header}
            onChange={(e) => set({ header: e.target.value })}
            className={inputClass}
          />
        </Field>

        <Field
          id="tpl-body"
          label="Message"
          aside={count(draft.body, LIMITS.body)}
          help="Write {{1}}, {{2}} where a name, amount or order number goes."
        >
          <textarea
            id="tpl-body"
            dir="auto"
            rows={7}
            value={draft.body}
            onChange={(e) => set({ body: e.target.value })}
            aria-describedby="tpl-body-note"
            className={inputClass}
          />
        </Field>

        <Field
          id="tpl-footer"
          label="Footer (optional)"
          aside={count(draft.footer, LIMITS.footer)}
        >
          <input
            id="tpl-footer"
            dir="auto"
            value={draft.footer}
            onChange={(e) => set({ footer: e.target.value })}
            className={inputClass}
          />
        </Field>

        <Field id="tpl-buttons" label="Buttons (optional)" help="One label on each line.">
          <textarea
            id="tpl-buttons"
            dir="auto"
            rows={2}
            value={draft.buttons}
            onChange={(e) => set({ buttons: e.target.value })}
            aria-describedby="tpl-buttons-note"
            className={inputClass}
          />
        </Field>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            className={buttonClass}
            onClick={() => {
              setDraft(EXAMPLE);
              setSamples({});
            }}
          >
            Try one with mistakes
          </button>
          <button
            type="button"
            className={buttonClass}
            disabled={!started && !draft.header && !draft.footer && !draft.buttons}
            onClick={() => {
              setDraft(EMPTY);
              setSamples({});
            }}
          >
            Clear
          </button>
        </div>
      </div>

      <div className="space-y-6">
        <div className="rounded-2xl border border-line bg-surface-2 p-5 sm:p-6">
          <p role="status" className="flex items-center gap-2 font-display text-lg font-bold text-ink">
            {started && errors === 0 && warnings === 0 ? (
              <CircleCheck className="size-5 shrink-0 text-brand-teal" aria-hidden />
            ) : null}
            {verdict}
          </p>
          {findings.length > 0 ? (
            <ul className="mt-5 space-y-5">
              {findings.map((f) => {
                const { icon: Icon, color, name } = LOOK[f.level];
                return (
                  <li key={f.title} className="flex gap-3">
                    <Icon className={`mt-0.5 size-5 shrink-0 ${color}`} aria-label={name} />
                    <div>
                      <p className="font-semibold text-ink">{f.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-ink-muted">{f.detail}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          ) : null}
        </div>

        {started ? (
          <div>
            <p className="text-sm font-medium text-ink">What the customer sees</p>
            <div className="mt-3">
              <WhatsAppBubble
                dir={urdu ? "rtl" : "ltr"}
                header={fillSamples(draft.header.trim(), samples)}
                body={fillSamples(draft.body.trim(), samples)}
                footer={draft.footer.trim()}
                buttons={buttons}
              />
            </div>
          </div>
        ) : null}

        {names.length > 0 ? (
          <fieldset>
            <legend className="text-sm font-medium text-ink">
              Sample values, to see it filled in
            </legend>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {names.map((name) => (
                <label key={name} className="text-sm text-ink-muted">
                  {`{{${name}}}`}
                  <input
                    dir="auto"
                    value={samples[name] ?? ""}
                    onChange={(e) => setSamples((s) => ({ ...s, [name]: e.target.value }))}
                    className={inputClass}
                  />
                </label>
              ))}
            </div>
          </fieldset>
        ) : null}
      </div>
    </div>
  );
}
