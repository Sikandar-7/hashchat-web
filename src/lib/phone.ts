/**
 * Turns a number the way people type it into what wa.me wants: digits only,
 * country code first, no zeroes in front, no plus, spaces or dashes
 * (faq.whatsapp.com/5913398998672934). A number without a country code is
 * read as Pakistani, because that is who this site is for.
 */
export type Phone =
  | { ok: true; digits: string; pakistani: boolean }
  | { ok: false; reason: "empty" | "letters" | "short" | "long" };

export function readPhone(input: string): Phone {
  // Urdu keyboards type ۰۳۰۰; Arabic ones ٠٣٠٠.
  const text = input
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .trim();
  if (!text) return { ok: false, reason: "empty" };
  if (/[^\d\s()+.\-\u200e\u200f\u202a-\u202e]/.test(text)) return { ok: false, reason: "letters" };

  let digits = text.replace(/\D/g, "");
  const international = /^[^\d]*\+/.test(text) || digits.startsWith("00");
  digits = digits.replace(/^00/, "");
  if (!international) {
    if (digits.startsWith("0")) digits = `92${digits.slice(1)}`;
    else if (digits.length === 10 && digits.startsWith("3")) digits = `92${digits}`;
  }
  // "+92 0300 …" is a common slip: the zero goes once the country code is there.
  digits = digits.replace(/^920+/, "92");

  const pakistani = digits.startsWith("92");
  if (digits.length < (pakistani ? 11 : 8)) return { ok: false, reason: "short" };
  // Every Pakistani mobile number is 92 + 10 digits; no number anywhere is over 15.
  if (digits.length > (pakistani ? 12 : 15)) return { ok: false, reason: "long" };
  if (/^923/.test(digits) && digits.length !== 12) return { ok: false, reason: "short" };
  return { ok: true, digits, pakistani };
}

export const chatLink = (digits: string, message: string) =>
  `https://wa.me/${digits}${message.trim() ? `?text=${encodeURIComponent(message.trim())}` : ""}`;
