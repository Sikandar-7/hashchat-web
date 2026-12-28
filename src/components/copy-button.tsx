"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

import { buttonClass } from "@/components/tools/field";

/** Copies a ready-made text. If the browser refuses, the text is still there to select. */
export function CopyButton({ text, label }: { text: string; label: string }) {
  const [state, setState] = useState<"" | "done" | "failed">("");
  const Icon = state === "done" ? Check : Copy;
  return (
    <button
      type="button"
      className={buttonClass}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setState("done");
        } catch {
          setState("failed");
        }
      }}
    >
      <Icon className={`size-4 ${state === "done" ? "text-brand-teal" : ""}`} aria-hidden />
      <span aria-live="polite">
        {state === "done" ? "Copied" : state === "failed" ? "Select and copy by hand" : label}
      </span>
    </button>
  );
}
