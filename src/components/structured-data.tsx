import {
  CURRENCY,
  founder,
  plans,
  setupVideoKeys,
  setupVideos,
  setupVideosPublished,
  site,
} from "@/lib/content";
import { LANDING_UPDATED } from "@/lib/guides";
import { localeMeta, pricingPath, t, type Locale } from "@/lib/i18n";

/**
 * The Android app as its own entity, pointing at its Play listing. Shared
 * with /download so both pages describe the same node (@id). No offers or
 * rating: the app is free to install but useless without a paid plan, and
 * there are no public reviews to cite.
 */
export const androidApp = {
  "@type": "MobileApplication",
  "@id": `${site.url}/#android-app`,
  name: site.name,
  operatingSystem: "Android",
  applicationCategory: "BusinessApplication",
  url: `${site.url}/download`,
  installUrl: site.playStore,
  downloadUrl: site.playStore,
  sameAs: [site.playStore],
  publisher: { "@id": `${site.url}/#organization` },
  description:
    "The mobile app for hashChat: the team's shared WhatsApp inbox, calls, contacts, broadcasts and push notifications on Android.",
} as const;

/**
 * JSON-LD for search engines and AI answer engines.
 *
 * The FAQPage block matters most here: assistants quote question/answer
 * pairs almost verbatim, so the answers people actually ask before
 * buying — who owns the number, what Meta charges, how to pay —
 * are the ones worth making machine-readable.
 *
 * Nothing is claimed that isn't true. There is deliberately no
 * `aggregateRating`: the product has no public reviews, and inventing
 * one is both dishonest and against Google's structured data policy —
 * it earns a manual action, not a rich result.
 */
export function StructuredData({ locale }: { locale: Locale }) {
  const copy = t(locale);
  const meta = localeMeta(locale);
  // Each locale gets its own FAQPage node at its own @id. One shared
  // node would mean the Urdu page publishing Roman Urdu answers, and an
  // answer engine quoting whichever it fetched last.
  const pageUrl = new URL(meta.href, site.url).toString();
  const organization = {
    "@type": "Organization",
    "@id": `${site.url}/#organization`,
    name: site.name,
    url: site.url,
    logo: `${site.url}/logo-512.png`,
    parentOrganization: {
      "@type": "Organization",
      name: site.company,
      url: site.companyUrl,
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lahore",
      addressCountry: "PK",
    },
    // The LinkedIn page is what lets a search engine tie this name to a
    // real, verifiable organisation rather than treating "hashChat" as a
    // string that happens to appear on a website. Without a sameAs there
    // is nothing to corroborate the entity against.
    sameAs: ["https://www.linkedin.com/company/hashchatuk"],
    // Names the human, so the brand is not the only entity on the page.
    founder: { "@id": `${site.url}/#person` },
    // The number in the header is the one buyers here actually use --
    // in this market a WhatsApp button gets a question a contact form
    // never would. Declaring it makes that reachable to assistants too.
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: `+${site.whatsapp}`,
      availableLanguage: ["en", "ur"],
    },
  };

  const person = {
    "@type": "Person",
    "@id": `${site.url}/#person`,
    name: founder.name,
    jobTitle: founder.jobTitle,
    url: founder.url,
    sameAs: [...founder.sameAs],
    worksFor: { "@id": `${site.url}/#organization` },
  };

  const software = {
    "@type": "SoftwareApplication",
    "@id": `${site.url}/#software`,
    // The Android app is the same product on the phone.
    hasPart: { "@id": `${site.url}/#android-app` },
    name: site.name,
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "CRM",
    operatingSystem: "Web, Android",
    url: site.url,
    publisher: { "@id": `${site.url}/#organization` },
    description:
      "Shared WhatsApp inbox for teams, with contacts, sales pipelines, broadcasts, automations and AI replies.",
    // The offers are on /pricing, next to the prices they describe.
  };

  const faqPage = {
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    inLanguage: meta.htmlLang,
    mainEntity: copy.faq.items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  // This page itself, so it carries a date: answer engines weigh how
  // recent a source is, and the landing page had none (only the guides).
  const webPage = {
    "@type": "WebPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: copy.meta.title,
    description: copy.meta.description,
    inLanguage: meta.htmlLang,
    isPartOf: { "@id": `${site.url}/#website` },
    about: { "@id": `${site.url}/#software` },
    dateModified: LANDING_UPDATED,
  };

  const website = {
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: site.name,
    publisher: { "@id": `${site.url}/#organization` },
    inLanguage: "en-PK",
  };

  // The setup reels, so they can show up in Google's video results.
  // Per-locale @id for the same reason as the FAQ: the name and
  // description are in this page's language.
  const videos = setupVideoKeys.map((key) => ({
    "@type": "VideoObject",
    "@id": `${pageUrl}#video-${key}`,
    name: copy.videos.items[key].title,
    description: copy.videos.items[key].body,
    thumbnailUrl: new URL(setupVideos[key].thumbnail, site.url).toString(),
    contentUrl: new URL(setupVideos[key].src, site.url).toString(),
    uploadDate: setupVideosPublished,
    duration: setupVideos[key].duration,
    publisher: { "@id": `${site.url}/#organization` },
  }));

  // One graph rather than separate script tags — the @id references
  // above only resolve if the nodes share a document.
  const graph = {
    "@context": "https://schema.org",
    "@graph": [organization, person, website, webPage, software, androidApp, faqPage, ...videos],
  };

  return (
    <script
      type="application/ld+json"
      // Content is ours and static; there is no user input in this tree.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}

/** /pricing: the page, and one offer per plan so a price can be read, not guessed. */
export function PricingStructuredData({ locale }: { locale: Locale }) {
  const c = t(locale).pricing;
  const url = `${site.url}${pricingPath(locale)}`;
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: c.pageTitle,
        description: c.pageDescription,
        inLanguage: localeMeta(locale).htmlLang,
        isPartOf: { "@id": `${site.url}/#website` },
        about: { "@id": `${site.url}/#software` },
        dateModified: LANDING_UPDATED,
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${site.url}/#software`,
        name: site.name,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web, Android",
        url: site.url,
        offers: plans.map((p) => ({
          "@type": "Offer",
          name: p.name,
          price: p.price,
          priceCurrency: CURRENCY,
          category: "subscription",
          url,
        })),
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
