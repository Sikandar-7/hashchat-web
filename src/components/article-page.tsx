import Link from "next/link";
import type { ReactNode } from "react";

import { Byline, GuideEnd, Sources, ToolCard } from "@/components/guide-parts";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { founder, site, waLink } from "@/lib/content";
import { guides, type GuideSlug, type GuideSource } from "@/lib/guides";
import { tools, type ToolSlug } from "@/lib/tools";

/**
 * The page around a guide or a free tool: structured data, menu, title,
 * byline, questions, sources, what to read next, footer. The guides written
 * before 28 Dec 2026 carry their own copy of this; new ones should use it.
 */

export type Question = { q: string; a: string };

const publisher = { "@id": `${site.url}/#organization` };
// Attributed to the person: the @id resolves to the Person node on the home
// page, and the inline name keeps this document readable on its own.
const author = { "@id": `${site.url}/#person`, "@type": "Person", name: founder.name };

function JsonLd({ graph }: { graph: object[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }),
      }}
    />
  );
}

const crumbs = (url: string, section: { name: string; path: string }, name: string) => ({
  "@type": "BreadcrumbList",
  "@id": `${url}/#breadcrumb`,
  itemListElement: [
    { "@type": "ListItem", position: 1, name: site.name, item: site.url },
    { "@type": "ListItem", position: 2, name: section.name, item: `${site.url}${section.path}` },
    { "@type": "ListItem", position: 3, name, item: url },
  ],
});

const faqNode = (url: string, faq: readonly Question[]) => ({
  "@type": "FAQPage",
  "@id": `${url}/#faq`,
  mainEntity: faq.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});

export function H2({ children, id }: { children: ReactNode; id?: string }) {
  return (
    <h2 id={id} className="scroll-mt-24 font-display text-2xl font-bold">
      {children}
    </h2>
  );
}

export function P({ children }: { children: ReactNode }) {
  return <p className="mt-4 leading-relaxed text-ink-muted">{children}</p>;
}

export function B({ children }: { children: ReactNode }) {
  return <strong className="text-ink">{children}</strong>;
}

export function A({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="text-brand-sky hover:underline">
      {children}
    </Link>
  );
}

export function Bullets({ items }: { items: readonly ReactNode[] }) {
  return (
    <ul className="mt-4 list-disc space-y-3 ps-5 leading-relaxed text-ink-muted marker:text-ink-faint">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

export function Table({
  head,
  rows,
}: {
  head: readonly string[];
  rows: readonly (readonly ReactNode[])[];
}) {
  return (
    <div className="mt-6 overflow-x-auto rounded-2xl border border-line">
      <table
        // Wide enough to read on a phone; the box around it scrolls sideways.
        className={`w-full text-left text-sm ${head.length > 3 ? "min-w-[40rem]" : head.length > 2 ? "min-w-[30rem]" : ""}`}>
        <thead className="border-b border-line bg-surface-2">
          <tr>
            {head.map((h) => (
              <th key={h} className="px-4 py-3 font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) =>
                j === 0 ? (
                  <th key={j} scope="row" className="px-4 py-3 align-top font-medium text-ink">
                    {cell}
                  </th>
                ) : (
                  <td key={j} className="px-4 py-3 align-top text-ink-muted">
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Faq({ items }: { items: readonly Question[] }) {
  return (
    <section>
      <H2>Questions people ask</H2>
      <div className="mt-6 divide-y divide-line rounded-2xl border border-line bg-surface/60">
        {items.map((f) => (
          <details key={f.q} className="group px-6 py-5">
            <summary className="cursor-pointer font-medium [&::-webkit-details-marker]:hidden">
              {f.q}
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function ReadNext({ slugs }: { slugs: readonly GuideSlug[] }) {
  return (
    <section>
      <H2>Read next</H2>
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {slugs.map((slug) => (
          <Link
            key={slug}
            href={`/${slug}`}
            className="rounded-2xl border border-line bg-surface/60 p-5 transition hover:border-brand-sky"
          >
            <p className="font-medium text-ink">{guides[slug].label}</p>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">{guides[slug].summary}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

const heading =
  "mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl";

export function GuidePage({
  slug,
  title,
  lead,
  description,
  faq,
  next,
  fits,
  ask,
  children,
}: {
  slug: GuideSlug;
  title: string;
  lead: string;
  description: string;
  faq: readonly Question[];
  next: readonly GuideSlug[];
  /** What hashChat does about this subject. Only what the product does today. */
  fits: ReactNode;
  /** The message WhatsApp opens with when the reader asks us. */
  ask: string;
  children: ReactNode;
}) {
  const g = guides[slug];
  const url = `${site.url}/${slug}`;
  return (
    <>
      <JsonLd
        graph={[
          {
            "@type": "Article",
            "@id": `${url}/#article`,
            headline: title,
            description,
            datePublished: g.published,
            dateModified: g.updated,
            inLanguage: "en-PK",
            author,
            publisher,
            mainEntityOfPage: url,
            citation: g.sources.map((s) => s.url),
          },
          crumbs(url, { name: "Guides", path: "/guides" }, g.label),
          faqNode(url, faq),
        ]}
      />
      <SiteNav locale="en" />
      <main className="mx-auto max-w-3xl px-5 py-16 sm:py-24">
        <p className="text-sm text-ink-faint">
          <Link href="/" className="hover:text-ink-muted">
            hashChat
          </Link>{" "}
          ·{" "}
          <Link href="/guides" className="hover:text-ink-muted">
            Guides
          </Link>
        </p>
        <h1 className={heading}>{title}</h1>
        <p className="mt-5 text-lg leading-relaxed text-ink-muted">{lead}</p>
        <Byline published={g.published} updated={g.updated} minutes={g.minutes} />

        <div className="mt-12 space-y-12">
          {children}
          <Faq items={faq} />
          <GuideEnd slug={slug} />
          <ReadNext slugs={next} />
          <section className="rounded-2xl border border-line bg-surface/60 p-7">
            <h2 className="font-display text-xl font-bold">Where hashChat fits</h2>
            <p className="mt-3 leading-relaxed text-ink-muted">{fits}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={`${site.appUrl}/signup`}
                className="brand-gradient rounded-xl px-5 py-3 text-center text-sm font-semibold text-white"
              >
                Create account
              </a>
              <a
                href={waLink(ask)}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-line bg-surface-2 px-5 py-3 text-center text-sm font-semibold text-ink"
              >
                Ask on WhatsApp
              </a>
            </div>
          </section>
        </div>
      </main>
      <SiteFooter locale="en" />
    </>
  );
}

export function ToolPage({
  slug,
  title,
  lead,
  description,
  tool,
  faq,
  sources,
  next,
  children,
}: {
  slug: ToolSlug;
  title: string;
  lead: string;
  description: string;
  /** The interactive part, straight under the title. */
  tool: ReactNode;
  faq: readonly Question[];
  sources: readonly GuideSource[];
  next: readonly GuideSlug[];
  children: ReactNode;
}) {
  const t = tools[slug];
  const url = `${site.url}/tools/${slug}`;
  return (
    <>
      <JsonLd
        graph={[
          {
            "@type": "WebApplication",
            "@id": `${url}/#tool`,
            name: t.label,
            description,
            url,
            applicationCategory: "BusinessApplication",
            operatingSystem: "Any, in a web browser",
            isAccessibleForFree: true,
            offers: { "@type": "Offer", price: "0", priceCurrency: "PKR" },
            datePublished: t.published,
            dateModified: t.updated,
            inLanguage: "en-PK",
            author,
            publisher,
          },
          crumbs(url, { name: "Free tools", path: "/tools" }, t.label),
          faqNode(url, faq),
        ]}
      />
      <SiteNav locale="en" />
      <main className="mx-auto max-w-5xl px-5 py-16 sm:py-24">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm text-ink-faint">
            <Link href="/" className="hover:text-ink-muted">
              hashChat
            </Link>{" "}
            ·{" "}
            <Link href="/tools" className="hover:text-ink-muted">
              Free tools
            </Link>
          </p>
          <h1 className={heading}>{title}</h1>
          <p className="mt-5 text-lg leading-relaxed text-ink-muted">{lead}</p>
        </div>

        <div className="mt-10">{tool}</div>

        <div className="mx-auto mt-16 max-w-3xl space-y-12">
          {children}
          <Faq items={faq} />
          <Sources items={sources} />
          <Byline published={t.published} updated={t.updated} />
          <section>
            <H2>Other free tools</H2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {(Object.keys(tools) as ToolSlug[])
                .filter((s) => s !== slug)
                .map((s) => (
                  <ToolCard key={s} slug={s} />
                ))}
            </div>
          </section>
          <ReadNext slugs={next} />
        </div>
      </main>
      <SiteFooter locale="en" />
    </>
  );
}
