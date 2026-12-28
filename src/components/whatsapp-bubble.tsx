import type { ReactNode } from "react";

/**
 * A WhatsApp message as the customer sees it: used for the ready-made
 * templates, the diagrams and the checker's preview. Variables that are still
 * blank stand out, so a reader can tell fixed text from what gets filled in.
 */

function withVariables(text: string): ReactNode[] {
  return text.split(/(\{\{[^{}]*\}\})/).map((part, i) =>
    part.startsWith("{{") ? (
      <span
        key={i}
        dir="ltr"
        className="rounded bg-brand-sky/20 px-1 font-medium text-brand-sky"
      >
        {part}
      </span>
    ) : (
      part
    ),
  );
}

export function WhatsAppBubble({
  header,
  body,
  footer,
  buttons = [],
  dir = "ltr",
}: {
  header?: string;
  body: string;
  footer?: string;
  buttons?: readonly string[];
  dir?: "ltr" | "rtl";
}) {
  const urdu = dir === "rtl";
  // Past three buttons WhatsApp shows two and folds the rest away.
  const shown = buttons.length > 3 ? [...buttons.slice(0, 2), "See all options"] : buttons;
  return (
    <div
      dir={dir}
      lang={urdu ? "ur" : undefined}
      className={`w-full max-w-sm overflow-hidden rounded-2xl rounded-ss-sm border border-line bg-surface-2 text-ink ${
        urdu ? "font-urdu" : ""
      }`}
    >
      <div className="px-4 py-3">
        {header ? <p className="mb-1.5 break-words font-semibold">{withVariables(header)}</p> : null}
        <p className={`whitespace-pre-line break-words ${urdu ? "" : "text-[15px] leading-relaxed"}`}>
          {withVariables(body)}
        </p>
        {footer ? <p className="mt-2 break-words text-sm text-ink-faint">{footer}</p> : null}
      </div>
      {shown.map((b, i) => (
        <p
          key={i}
          className="break-words border-t border-line px-4 py-2.5 text-center text-sm font-medium text-brand-sky"
        >
          {b}
        </p>
      ))}
    </div>
  );
}
