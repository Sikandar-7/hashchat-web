import type { Metadata } from "next";
import Link from "next/link";

import { ToolCard } from "@/components/guide-parts";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { founder, site } from "@/lib/content";
import { guideSlugs, guides, guideTopics, type GuideTopic } from "@/lib/guides";
import { toolSlugs } from "@/lib/tools";

/**
 * /guides — every guide on one page.
 *
 * Until 19 Dec 2026 the guides were reachable only from the footer strip
 * and the sitemap; a reader (or a reviewer such as AdSense's) landing on
 * the site had no single place that showed what we have written. Reads
 * the same table as the footer and the sitemap (src/lib/guides.ts), so a
 * new guide appears here the moment it is added there.
 */

const PAGE_URL = `${site.url}/guides`;

export const metadata: Metadata = {
  title: "WhatsApp Business Guides for Pakistan",
  description:
    "Plain-language guides to the WhatsApp Business API in Pakistan: pricing in rupees, messaging limits, broadcasts, bans, the green tick and more.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    title: "WhatsApp Business guides for Pakistan",
    description: "Pricing, limits, broadcasts, bans and the green tick, explained from Meta's own rules.",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
};

const topics = Object.keys(guideTopics) as GuideTopic[];

const fmt = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

export default function GuidesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${PAGE_URL}/#page`,
        url: PAGE_URL,
        name: "WhatsApp Business guides for Pakistan",
        inLanguage: "en-PK",
        publisher: { "@id": `${site.url}/#organization` },
        hasPart: guideSlugs.map((slug) => ({
          "@type": "Article",
          headline: guides[slug].label,
          url: `${site.url}/${slug}`,
          datePublished: guides[slug].published,
          dateModified: guides[slug].updated,
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${PAGE_URL}/#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "hashChat", item: site.url },
          { "@type": "ListItem", position: 2, name: "Guides", item: PAGE_URL },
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
        <p className="text-sm text-ink-faint">
          <Link href="/" className="hover:text-ink-muted">
            hashChat
          </Link>{" "}
          · Guides
        </p>

        <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
          WhatsApp Business, explained for Pakistan
        </h1>

        <p className="mt-5 text-lg leading-relaxed text-ink-muted">
          Straight answers to the questions businesses here ask most: what the
          API costs in rupees, how many people you can message, why broadcasts
          fail, and what to do when a number is banned. Every guide is written
          from Meta&rsquo;s and WhatsApp&rsquo;s own documentation and dated
          when its facts change.
        </p>

        <nav aria-label="Topics" className="mt-8 flex flex-wrap gap-2 text-sm">
          {topics.map((topic) => (
            <a
              key={topic}
              href={`#${topic}`}
              className="rounded-full border border-line bg-surface-2 px-4 py-2 text-ink-muted transition hover:border-brand-sky hover:text-ink"
            >
              {guideTopics[topic].title}
            </a>
          ))}
          <a
            href="#tools"
            className="rounded-full border border-line bg-surface-2 px-4 py-2 text-ink-muted transition hover:border-brand-sky hover:text-ink"
          >
            Free tools
          </a>
        </nav>

        {topics.map((topic) => (
          <section key={topic} id={topic} className="mt-14 scroll-mt-24">
            <h2 className="font-display text-2xl font-bold">{guideTopics[topic].title}</h2>
            <p className="mt-2 leading-relaxed text-ink-muted">{guideTopics[topic].lead}</p>
            <ul className="mt-6 space-y-4">
              {guideSlugs
                .filter((slug) => guides[slug].topic === topic)
                .map((slug) => {
                  const g = guides[slug];
                  return (
                    <li key={slug}>
                      <Link
                        href={`/${slug}`}
                        className="block rounded-2xl border border-line bg-surface/60 p-6 transition hover:border-brand-sky"
                      >
                        <h3 className="font-display text-xl font-bold text-ink">{g.label}</h3>
                        <p className="mt-2 leading-relaxed text-ink-muted">{g.summary}</p>
                        <p className="mt-3 text-sm text-ink-faint">
                          {g.updated !== g.published
                            ? `Checked ${fmt(g.updated)}`
                            : `Published ${fmt(g.published)}`}
                          , {g.minutes} min read
                        </p>
                      </Link>
                    </li>
                  );
                })}
            </ul>
          </section>
        ))}

        <section id="tools" className="mt-14 scroll-mt-24">
          <h2 className="font-display text-2xl font-bold">Free tools</h2>
          <p className="mt-2 leading-relaxed text-ink-muted">
            They work in your browser. No account, nothing saved.
          </p>
          <div className="mt-6 space-y-4">
            {toolSlugs.map((slug) => (
              <ToolCard key={slug} slug={slug} />
            ))}
          </div>
        </section>

        <section className="mt-16 rounded-2xl border border-line bg-surface/60 p-7">
          <h2 className="font-display text-xl font-bold">Who writes these</h2>
          <p className="mt-3 leading-relaxed text-ink-muted">
            {founder.name}, who builds hashChat. Every fact is checked against
            Meta&rsquo;s own pages, which are linked at the end of each guide.{" "}
            <Link href="/about#author" className="text-ink underline underline-offset-4">
              How we write and correct them
            </Link>
            . Found something out of date?{" "}
            <Link href="/contact" className="text-ink underline underline-offset-4">
              Tell us
            </Link>
            .
          </p>
        </section>
      </main>

      <SiteFooter locale="en" />
    </>
  );
}
