import Link from "next/link";

import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { site } from "@/lib/content";
import { pageMeta } from "@/lib/page-meta";
import { tools, toolSlugs } from "@/lib/tools";

/** /tools: every free tool on one page, from the table in src/lib/tools.ts. */

const PAGE_URL = `${site.url}/tools`;

export const metadata = pageMeta({
  path: "/tools",
  title: "Free WhatsApp Tools for Pakistani Shops",
  shareTitle: "Free WhatsApp tools for Pakistani shops",
  description:
    "Three free tools: make a WhatsApp link and QR code, work out Meta's API charges in rupees, and check a message template before Meta sees it. No sign-up.",
  type: "website",
});

const WHEN: Record<(typeof toolSlugs)[number], string> = {
  "whatsapp-link-generator":
    "For any shop on WhatsApp, on the free app or the API. Put the link in your Instagram bio and the QR code on the counter, and customers reach you without saving your number.",
  "whatsapp-cost-calculator":
    "For anyone comparing the WhatsApp Business API with the free app, or planning a sale message. It uses Meta's own rates for Pakistan, so you can check a quote you were given.",
  "whatsapp-template-checker":
    "For anyone already on the API. A rejected template can cost you a day, and most rejections come from small things you can see before submitting.",
};

export default function ToolsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${PAGE_URL}/#page`,
        url: PAGE_URL,
        name: "Free WhatsApp tools",
        inLanguage: "en-PK",
        publisher: { "@id": `${site.url}/#organization` },
        hasPart: toolSlugs.map((slug) => ({
          "@type": "WebApplication",
          name: tools[slug].label,
          url: `${PAGE_URL}/${slug}`,
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${PAGE_URL}/#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "hashChat", item: site.url },
          { "@type": "ListItem", position: 2, name: "Free tools", item: PAGE_URL },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteNav locale="en" />
      <main className="mx-auto max-w-3xl px-5 py-16 sm:py-24">
        <h1 className="font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
          Free WhatsApp tools
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-ink-muted">
          Three small tools for jobs that come up in every shop on WhatsApp. They are free, there is
          nothing to sign up for, and you don&rsquo;t need hashChat to use them.
        </p>

        <ul className="mt-12 space-y-6">
          {toolSlugs.map((slug) => (
            <li key={slug}>
              <Link
                href={`/tools/${slug}`}
                className="block rounded-2xl border border-line bg-surface/60 p-7 transition hover:border-brand-sky"
              >
                <h2 className="font-display text-2xl font-bold text-ink">{tools[slug].label}</h2>
                <p className="mt-3 leading-relaxed text-ink">{tools[slug].summary}</p>
                <p className="mt-3 leading-relaxed text-ink-muted">{WHEN[slug]}</p>
              </Link>
            </li>
          ))}
        </ul>

        <section className="mt-16">
          <h2 className="font-display text-2xl font-bold">What happens to what you type</h2>
          <p className="mt-4 leading-relaxed text-ink-muted">
            Nothing leaves your phone or computer. Each tool does its work inside the page: your number,
            your message and your figures are not sent to us or saved anywhere, and they are gone when you
            close the tab.
          </p>
          <p className="mt-4 leading-relaxed text-ink-muted">
            The rates and rules inside the tools come from Meta&rsquo;s public documentation. Every tool
            page links to the pages it uses, with the date we last checked them. If you find a mistake,{" "}
            <Link href="/contact" className="text-brand-sky hover:underline">
              tell us
            </Link>{" "}
            and we will fix it. For the background to any of this, see the{" "}
            <Link href="/guides" className="text-brand-sky hover:underline">
              guides
            </Link>
            .
          </p>
        </section>
      </main>
      <SiteFooter locale="en" />
    </>
  );
}
