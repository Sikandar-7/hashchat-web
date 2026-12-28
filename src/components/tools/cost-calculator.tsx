"use client";

import { useState } from "react";

import { Field, inputClass } from "@/components/tools/field";
import { metaRates, ratePkr, type MetaCategory } from "@/lib/content";
import { monthCost, rupees } from "@/lib/message-cost";

const LABELS: Record<MetaCategory, string> = {
  marketing: "Marketing",
  utility: "Utility",
  authentication: "Authentication",
  service: "Replies",
};

const FIELDS = [
  {
    key: "marketing",
    label: "Offers and broadcasts",
    help: "Marketing templates delivered in a month. One offer to 500 people is 500.",
  },
  {
    key: "utility",
    label: "Order updates and reminders",
    help: "Utility templates: confirmations, dispatch, payment due.",
  },
  {
    key: "authentication",
    label: "One-time codes",
    help: "Authentication templates, for logins. Most shops send none.",
  },
  {
    key: "service",
    label: "Replies to customers",
    help: "Every message your team or a bot sends within 24 hours of the customer's last one.",
  },
  {
    key: "numbers",
    label: "WhatsApp numbers you send from",
    help: `Each number gets ${metaRates.freeServicePerNumber.toLocaleString("en")} free replies a month.`,
  },
] as const;

type Key = (typeof FIELDS)[number]["key"] | "rate";

const START: Record<Key, string> = {
  marketing: "500",
  utility: "300",
  authentication: "0",
  service: "1500",
  numbers: "1",
  rate: String(metaRates.pkrPerUsd),
};

const whole = (text: string) => {
  const v = Math.floor(Number(text.replace(/[,\s]/g, "")));
  return Number.isFinite(v) && v > 0 ? Math.min(v, 100_000_000) : 0;
};

export function CostCalculator() {
  const [values, setValues] = useState(START);
  const set = (key: Key, value: string) => setValues((v) => ({ ...v, [key]: value }));

  const typedRate = Number(values.rate);
  const rateOk = Number.isFinite(typedRate) && typedRate >= 1 && typedRate <= 10_000;
  const rate = rateOk ? typedRate : metaRates.pkrPerUsd;

  const { lines, usd } = monthCost({
    marketing: whole(values.marketing),
    utility: whole(values.utility),
    authentication: whole(values.authentication),
    service: whole(values.service),
    numbers: Math.max(1, whole(values.numbers)),
  });
  const freeUsed = lines[3].count - lines[3].charged;

  return (
    <div className="grid gap-8 rounded-2xl border border-line bg-surface/60 p-5 sm:p-8 lg:grid-cols-2">
      <div className="space-y-5">
        {FIELDS.map((f) => (
          <Field key={f.key} id={`cost-${f.key}`} label={f.label} help={f.help}>
            <input
              id={`cost-${f.key}`}
              inputMode="numeric"
              autoComplete="off"
              value={values[f.key]}
              onChange={(e) => set(f.key, e.target.value.replace(/[^\d,]/g, "").slice(0, 11))}
              aria-describedby={`cost-${f.key}-note`}
              className={inputClass}
            />
          </Field>
        ))}
        <Field
          id="cost-rate"
          label="Rupees to one US dollar"
          help="Meta prices messages to Pakistan in dollars. Type the rate your card is charged at."
          error={rateOk ? "" : `Enter a rate, such as ${metaRates.pkrPerUsd}.`}
        >
          <input
            id="cost-rate"
            inputMode="decimal"
            autoComplete="off"
            value={values.rate}
            onChange={(e) => set("rate", e.target.value.replace(/[^\d.]/g, "").slice(0, 8))}
            aria-invalid={rateOk ? undefined : true}
            aria-describedby="cost-rate-note"
            className={inputClass}
          />
        </Field>
      </div>

      <div className="h-fit rounded-2xl border border-line bg-surface-2 p-5 sm:p-7 lg:sticky lg:top-24">
        <p className="text-sm text-ink-muted">Meta&rsquo;s charges for the month</p>
        <p aria-live="polite" className="mt-1 font-display text-4xl font-extrabold text-ink">
          {rupees(usd, rate)}
        </p>
        <p className="mt-1 text-sm text-ink-faint">
          US${usd.toLocaleString("en", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </p>

        <table className="mt-6 w-full text-left text-sm">
          <thead>
            <tr className="border-b border-line text-ink-faint">
              <th className="py-2 font-medium">Type</th>
              <th className="py-2 ps-3 text-right font-medium">Charged</th>
              <th className="py-2 ps-3 text-right font-medium">Each</th>
              <th className="py-2 ps-3 text-right font-medium">Total</th>
            </tr>
          </thead>
          <tbody>
            {lines.map((l) => (
              <tr key={l.category} className="border-b border-line/60">
                <th scope="row" className="py-2.5 font-medium text-ink">
                  {LABELS[l.category]}
                </th>
                <td className="py-2.5 ps-3 text-right text-ink-muted">{l.charged.toLocaleString("en")}</td>
                <td className="py-2.5 ps-3 text-right text-ink-muted">
                  {ratePkr(l.category, rate).toFixed(2)}
                </td>
                <td className="py-2.5 ps-3 text-right text-ink">
                  {Math.round(l.usd * rate).toLocaleString("en-PK")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {freeUsed > 0 ? (
          <p className="mt-4 text-sm leading-relaxed text-brand-teal">
            {freeUsed.toLocaleString("en")} of your replies are free.
          </p>
        ) : null}
        <p className="mt-4 text-sm leading-relaxed text-ink-faint">
          Not included: your software&rsquo;s subscription, any margin a reseller adds, and bank or tax
          charges on the card payment.
        </p>
      </div>
    </div>
  );
}
