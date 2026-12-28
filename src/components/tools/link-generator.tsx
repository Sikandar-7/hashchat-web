"use client";

import { Check, Copy, Download } from "lucide-react";
import { useState } from "react";

import qrcode from "qrcode-generator";

import { buttonClass, Field, inputClass } from "@/components/tools/field";
import { chatLink, readPhone } from "@/lib/phone";

const REASONS = {
  empty: "",
  letters: "Only digits here, please, with + in front for a number outside Pakistan.",
  short: "This number looks too short. A Pakistani mobile is 11 digits, like 0300 1234567.",
  long: "This number has too many digits.",
} as const;

/** Blank border around the code; scanners need four squares of it. */
const QUIET = 4;

/** Above this many squares a side, a printed code gets hard to scan. */
const DENSE = 65;

function makeQr(text: string): { size: number; path: string } | null {
  try {
    const qr = qrcode(0, "M");
    qr.addData(text, "Byte");
    qr.make();
    const size = qr.getModuleCount();
    let path = "";
    for (let r = 0; r < size; r++)
      for (let c = 0; c < size; c++)
        if (qr.isDark(r, c)) path += `M${c + QUIET} ${r + QUIET}h1v1h-1z`;
    return { size: size + QUIET * 2, path };
  } catch {
    // The text is longer than the largest QR code can hold.
    return null;
  }
}

const svgFile = (qr: { size: number; path: string }) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${qr.size} ${qr.size}" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fff"/><path d="${qr.path}" fill="#000"/></svg>`;

function save(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function savePng(qr: { size: number; path: string }, name: string) {
  // Whole pixels per square, so the edges stay sharp when printed.
  const scale = Math.ceil(1200 / qr.size);
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = qr.size * scale;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.scale(scale, scale);
  ctx.fillStyle = "#000";
  ctx.fill(new Path2D(qr.path));
  canvas.toBlob((blob) => blob && save(blob, name), "image/png");
}

export function LinkGenerator() {
  const [number, setNumber] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState<"" | "done" | "failed">("");

  const phone = readPhone(number);
  const link = phone.ok ? chatLink(phone.digits, message) : "";
  const qr = link ? makeQr(link) : null;
  const error = phone.ok ? "" : REASONS[phone.reason];

  async function copy() {
    try {
      await navigator.clipboard.writeText(link);
      setCopied("done");
    } catch {
      setCopied("failed");
    }
  }

  return (
    <div className="grid gap-8 rounded-2xl border border-line bg-surface/60 p-5 sm:p-8 lg:grid-cols-[1fr_320px]">
      <div className="space-y-6">
        <Field
          id="wa-number"
          label="Your WhatsApp number"
          error={error}
          help="Type it any way you like. For a number outside Pakistan, start with + and the country code."
        >
          <input
            id="wa-number"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="0300 1234567"
            value={number}
            onChange={(e) => {
              setNumber(e.target.value);
              setCopied("");
            }}
            aria-invalid={error ? true : undefined}
            aria-describedby="wa-number-note"
            className={inputClass}
          />
        </Field>

        <Field
          id="wa-message"
          label="Message the customer sends you (optional)"
          help="It appears already typed in their chat. They can change it before pressing send. Any language works."
        >
          <textarea
            id="wa-message"
            dir="auto"
            rows={3}
            maxLength={500}
            placeholder="Hello, I want to ask about a product."
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              setCopied("");
            }}
            aria-describedby="wa-message-note"
            className={inputClass}
          />
        </Field>

        <div>
          <p className="text-sm font-medium text-ink">Your link</p>
          <p
            aria-live="polite"
            className={`mt-2 rounded-xl border border-dashed border-line px-4 py-3 text-base ${
              link ? "break-all text-brand-sky" : "text-ink-faint"
            }`}
          >
            {link || "Enter your number and the link appears here."}
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button type="button" onClick={copy} disabled={!link} className={buttonClass}>
              {copied === "done" ? (
                <Check className="size-4 text-brand-teal" aria-hidden />
              ) : (
                <Copy className="size-4" aria-hidden />
              )}
              {copied === "done" ? "Copied" : "Copy link"}
            </button>
            {link ? (
              <a href={link} target="_blank" rel="noopener noreferrer" className={buttonClass}>
                Try it
              </a>
            ) : null}
          </div>
          <p role="status" className="mt-2 text-sm text-ink-faint">
            {copied === "failed"
              ? "Your browser blocked copying. Select the link above and copy it by hand."
              : ""}
          </p>
        </div>
      </div>

      <div className="flex flex-col items-center">
        <div className="flex aspect-square w-full max-w-[280px] items-center justify-center overflow-hidden rounded-2xl bg-white p-2">
          {qr ? (
            <svg
              viewBox={`0 0 ${qr.size} ${qr.size}`}
              shapeRendering="crispEdges"
              role="img"
              aria-label="QR code that opens your WhatsApp chat"
              className="size-full"
            >
              <path d={qr.path} fill="#000" />
            </svg>
          ) : (
            <p className="px-6 text-center text-sm text-neutral-600">
              {link
                ? "This message is too long for a QR code. Shorten it."
                : "Your QR code appears here."}
            </p>
          )}
        </div>
        {qr && qr.size > DENSE + QUIET * 2 ? (
          <p className="mt-3 max-w-[280px] text-center text-sm text-ink-muted">
            A long message makes a crowded code. Shorten it, or print the code larger.
          </p>
        ) : null}
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            disabled={!qr}
            onClick={() => qr && savePng(qr, "whatsapp-qr.png")}
            className={buttonClass}
          >
            <Download className="size-4" aria-hidden />
            PNG
          </button>
          <button
            type="button"
            disabled={!qr}
            onClick={() =>
              qr && save(new Blob([svgFile(qr)], { type: "image/svg+xml" }), "whatsapp-qr.svg")
            }
            className={buttonClass}
          >
            <Download className="size-4" aria-hidden />
            SVG for print
          </button>
        </div>
      </div>
    </div>
  );
}
