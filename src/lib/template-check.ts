/**
 * The checks behind /tools/whatsapp-template-checker.
 *
 * Every rule is Meta's, from its template pages (read 28 Dec 2026):
 *   templates/template-review
 *     - braces: "The correct format is {{1}} for positional parameters"
 *     - no "special characters such as a #, $, or %" in a parameter
 *     - sequential parameters; not too many for the message length
 *     - "cannot start or end with a parameter"
 *     - no full card, account or national ID numbers; nothing threatening
 *       ("legal action", "publicly shame")
 *   templates/components
 *     - header 60 characters, 1 parameter, no Markdown characters
 *     - body 1,024; footer 60, no parameters
 *     - up to 10 buttons, labels 40; more than three are folded behind "See
 *       all options"; four or more can't be viewed on WhatsApp desktop
 *   templates/overview
 *     - named parameters: "unique, single strings, composed of lowercase
 *       characters and underscores"; an example value for every parameter
 *   templates/template-categorization
 *     - utility must be "non-promotional"; mixed or unclear content counts as
 *       marketing
 * What Meta does not publish is marked as our own reading in the wording: how
 * many variables are too many, and which words it treats as promotional.
 *
 * No dependencies on purpose, so it can be run on its own in Node.
 */

export type Level = "error" | "warning" | "tip";

export type Finding = { level: Level; title: string; detail: string };

export type TemplateDraft = {
  category: "marketing" | "utility";
  header: string;
  body: string;
  footer: string;
  buttons: readonly string[];
};

export const LIMITS = { header: 60, body: 1024, footer: 60, button: 40, buttons: 10 } as const;

const VARIABLE = /\{\{([^{}]*)\}\}/g;

export const variablesIn = (text: string): string[] =>
  [...text.matchAll(VARIABLE)].map((m) => m[1]);

/** People count an emoji or an Urdu letter as one character; so do we. */
export const lengthOf = (text: string): number => [...text].length;

const wordsIn = (text: string): number =>
  text.replace(VARIABLE, " ").split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;

const PROMO =
  /\b(sale|discounts?|offers?|deals?|promo|voucher|coupon|cashback|buy (?:one|now)|shop now|limited time|flat \d+|hurry|new arrivals?|new collection|free (?:gift|delivery|shipping))\b|\d+\s?%\s?off|رعایت|سیل|ڈسکاؤنٹ/iu;
const SENSITIVE =
  /\b(cnic|national id|id card|card number|cvv|cvc|pin code|atm pin|password|account number|iban)\b|شناختی کارڈ|پاس ورڈ/iu;
const THREAT =
  /\b(legal action|legal notice|court|police|f\.?i\.?r|lawyer|defaulter|blacklist(?:ed)?)\b|قانونی کارروائی|پولیس/iu;
const OPT_OUT = /\b(stop|unsubscribe|opt[ -]?out)\b|بند کریں/iu;
const BLANK = /\[[^\]\n]{1,30}\]|<[a-z][^>\n]{0,30}>|_{3,}/i;

function checkVariables(where: string, text: string): Finding[] {
  const out: Finding[] = [];
  const error = (title: string, detail: string) => out.push({ level: "error", title, detail });

  if (/[{}]/.test(text.replace(VARIABLE, ""))) {
    error(
      `Broken curly brackets in the ${where}`,
      "A variable needs two brackets on each side with nothing else inside but its number or name: {{1}}, not {1} or {{1}.",
    );
  }

  const names = variablesIn(text);
  const bad = names.filter((n) => !/^\d+$/.test(n) && !/^[a-z_][a-z0-9_]*$/.test(n));
  if (bad.length > 0) {
    error(
      `Variable written wrongly: {{${bad[0]}}}`,
      "Use a number, like {{1}}, or a name in small letters and underscores, like {{first_name}}. No spaces, capitals or signs such as #, $ or %.",
    );
    return out;
  }

  const numbers = names.filter((n) => /^\d+$/.test(n)).map(Number);
  const named = names.filter((n) => !/^\d+$/.test(n));
  if (numbers.length > 0 && named.length > 0) {
    error(
      `Numbers and names mixed in the ${where}`,
      "A template uses one style for all its variables: either {{1}}, {{2}} or names like {{first_name}}.",
    );
  } else if (numbers.length > 0) {
    const seen = [...new Set(numbers)];
    if (seen.some((n, i) => n !== i + 1)) {
      error(
        `Variables out of order in the ${where}`,
        `They have to count up from 1 without a gap. Yours read ${seen.map((n) => `{{${n}}}`).join(", ")}.`,
      );
    }
  } else if (new Set(named).size !== named.length) {
    error(`The same name used twice in the ${where}`, "Every named variable has to be unique.");
  }
  return out;
}

export function checkTemplate(draft: TemplateDraft): Finding[] {
  const out: Finding[] = [];
  const add = (level: Level, title: string, detail: string) => out.push({ level, title, detail });

  const header = draft.header.trim();
  const body = draft.body.trim();
  const footer = draft.footer.trim();
  const buttons = draft.buttons.map((b) => b.trim()).filter(Boolean);
  const everything = [header, body, footer, ...buttons].join("\n");

  if (!body) {
    if (header || footer || buttons.length > 0) {
      add("error", "No message text", "The body is the one part every template must have.");
    }
    return out;
  }

  // Lengths
  for (const [name, text, max] of [
    ["header", header, LIMITS.header],
    ["body", body, LIMITS.body],
    ["footer", footer, LIMITS.footer],
  ] as const) {
    const n = lengthOf(text);
    if (n > max) {
      add("error", `The ${name} is too long`, `${n} characters; Meta allows ${max.toLocaleString("en")}.`);
    }
  }

  // Header and footer
  out.push(...checkVariables("header", header), ...checkVariables("body", body));
  if (variablesIn(header).length > 1) {
    add("error", "Too many variables in the header", "A text header can hold one.");
  }
  if (/[*_~`]/.test(header.replace(VARIABLE, ""))) {
    add("warning", "Formatting signs in the header", "Meta asks you not to use *, _, ~ or ` in a text header.");
  }
  if (/[{}]/.test(footer)) {
    add("error", "Variable in the footer", "The footer is fixed text. Move the variable to the body.");
  }

  // Variables in the body
  const vars = variablesIn(body);
  if (/^\{\{[^{}]*\}\}/.test(body)) {
    add("error", "The message starts with a variable", "Put a word before it, such as “Hello {{1}}”.");
  }
  if (/\{\{[^{}]*\}\}$/.test(body)) {
    add("error", "The message ends with a variable", "Finish with words, such as “Your order number is {{2}}. Thank you.”");
  }
  if (/\}\}\s*\{\{/.test(body)) {
    add("warning", "Two variables side by side", "With nothing between them a reviewer can't tell what each one is. Put words around them.");
  }
  const words = wordsIn(body);
  if (vars.length > 0 && words < vars.length * 3) {
    add(
      "warning",
      "Very few words for this many variables",
      `${words} fixed words and ${vars.length} variable${vars.length > 1 ? "s" : ""}. Meta rejects templates with too many variables for their length. It doesn't publish the ratio, so the safe fix is more fixed text or fewer blanks.`,
    );
  } else if (words < 4) {
    add(
      "warning",
      "Too short to understand",
      "When Meta can't tell what a message is for, it files it as marketing. Say what it is about.",
    );
  }
  if (BLANK.test(body)) {
    add(
      "warning",
      "This looks like a blank to fill in",
      "WhatsApp would send it exactly as typed. Only {{1}} style variables get replaced.",
    );
  }

  // Wording
  if (SENSITIVE.test(everything)) {
    add(
      "warning",
      "Mentions an ID, card, account or password",
      "Never ask a customer to send a full card, account or CNIC number, or a document showing one. Asking for the last 4 digits is allowed.",
    );
  }
  if (THREAT.test(everything)) {
    add(
      "warning",
      "Could read as a threat",
      "Meta rejects messages that threaten legal action or public shaming, even for money that is really owed. Ask for the payment and offer help.",
    );
  }
  const promo = everything.match(PROMO)?.[0];
  if (draft.category === "utility" && promo) {
    add(
      "warning",
      "Meta may charge this as marketing",
      `“${promo}” sounds like selling. A utility message can't promote anything, and a message that does both counts as marketing.`,
    );
  }

  // Buttons
  if (buttons.length > LIMITS.buttons) {
    add("error", "Too many buttons", `${buttons.length} buttons; Meta allows ${LIMITS.buttons}.`);
  }
  const long = buttons.find((b) => lengthOf(b) > LIMITS.button);
  if (long) {
    add("error", "A button label is too long", `“${long}” is ${lengthOf(long)} characters; the limit is ${LIMITS.button}.`);
  }
  if (buttons.length > 3 && buttons.length <= LIMITS.buttons) {
    add(
      "tip",
      "Some buttons will be hidden",
      "With more than three, WhatsApp shows two and folds the rest behind “See all options”. Four or more can't be opened on WhatsApp for desktop at all.",
    );
  }
  if (draft.category === "marketing" && !OPT_OUT.test(everything)) {
    add(
      "tip",
      "No way out for the customer",
      "Not required for approval, but people who can't stop your messages block you instead, and blocks lower your quality. A “Stop promotions” button is enough.",
    );
  }
  if (vars.length + variablesIn(header).length > 0) {
    add(
      "tip",
      "Have a sample ready for every variable",
      "Meta asks for an example value for each one when you submit. A missing sample is a common reason for rejection.",
    );
  }

  return out;
}

/** The text a customer would see, with sample values in place of variables. */
export function fillSamples(text: string, samples: Record<string, string>): string {
  return text.replace(VARIABLE, (whole, name: string) => samples[name] || whole);
}
