/**
 * The free tools: one table, read by /tools, the home page, the footer, the
 * sitemap and the guides that point to a tool. Each runs in the reader's
 * browser and sends nothing anywhere; keep it that way, the pages say so.
 */
export const tools = {
  "whatsapp-link-generator": {
    published: "2026-12-28",
    updated: "2026-12-28",
    label: "WhatsApp link and QR code maker",
    short: "Link and QR maker",
    summary:
      "Turn your number into a wa.me link that opens a chat with your message already typed, and a QR code to print for the shop counter.",
  },
  "whatsapp-cost-calculator": {
    published: "2026-12-28",
    updated: "2026-12-28",
    label: "WhatsApp API cost calculator (PKR)",
    short: "Cost calculator",
    summary:
      "Work out a month of Meta's WhatsApp charges in rupees: offers, order updates, codes and replies, at today's dollar rate.",
  },
  "whatsapp-template-checker": {
    published: "2026-12-28",
    updated: "2026-12-28",
    label: "WhatsApp template checker",
    short: "Template checker",
    summary:
      "Paste a message template and see the mistakes Meta rejects for, before you submit it: variables, lengths, wording and category.",
  },
} as const;

export type ToolSlug = keyof typeof tools;

export const toolSlugs = Object.keys(tools) as ToolSlug[];
