import type { Metadata, Viewport } from "next";
import { Inter, Noto_Nastaliq_Urdu, Plus_Jakarta_Sans } from "next/font/google";

import { AdsenseSiteScript } from "@/components/adsense-site-script";
import { adsense } from "@/lib/ads";
import { legal } from "@/lib/content";

import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-sora",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

// Only the /ur subtree uses this, but the variable is declared on <html>
// with the others: Tailwind v4 resolves @theme tokens against :root, so
// a font variable set anywhere lower is out of scope by the time
// --font-urdu is computed. next/font still only ships the files to
// pages that reference the class.
const nastaliq = Noto_Nastaliq_Urdu({
  variable: "--font-nastaliq",
  subsets: ["arabic"],
  weight: ["400", "600"],
  display: "swap",
  // Not preloaded: as a <link rel=preload> it was fetched on every page —
  // ~240 KB, the heaviest thing on the English homepage and most of its
  // 5 s mobile LCP (Lighthouse, 28 Nov 2026). Without it the browser
  // downloads the font only where Urdu text uses it (/ur).
  preload: false,
});

const SITE_URL = "https://hashchat.uk";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // English defaults: the root and every guide and legal page are English
  // (since 2026-09-13). /roman and /ur set their own.
  title: {
    default: "hashChat — WhatsApp CRM & Team Inbox for Pakistan",
    template: "%s — hashChat",
  },
  description:
    "One shared WhatsApp Business API inbox for your whole team, with contacts, sales pipelines, broadcasts, automations and an Android app.",
  keywords: [
    "WhatsApp CRM",
    "shared WhatsApp inbox",
    "WhatsApp Business API",
    "WhatsApp broadcast",
    "CRM Pakistan",
  ],
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "hashChat",
    // Matches `inLanguage` in the JSON-LD and the page's own `lang`.
    // Without it some scrapers guess, and a wrong guess changes which
    // regional preview a platform shows.
    locale: "en_PK",
    title: "hashChat — WhatsApp CRM & Team Inbox for Pakistan",
    description:
      "One shared WhatsApp Business API inbox for your whole team, with contacts, sales pipelines, broadcasts, automations and an Android app.",
    // A static file, not a generated route: social scrapers fetch once
    // and do not retry, so an OG endpoint that is cold or erroring at
    // the moment a link is first shared costs you the preview for good.
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "hashChat — one WhatsApp inbox for your whole team",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "hashChat — WhatsApp CRM & Team Inbox for Pakistan",
    description: "One shared WhatsApp inbox your whole team can run.",
    images: ["/og.png"],
  },
  alternates: { canonical: SITE_URL },
  // Meta's domain-verification tag. `other` is Next's escape hatch for a
  // plain <meta name=... content=...> with no first-class field, and it
  // renders server-side into <head> -- which is exactly what Meta checks
  // for and what a client-injected tag would fail.
  other: {
    "facebook-domain-verification": legal.metaDomainVerification,
    "google-adsense-account": adsense.client,
  },
};

export const viewport: Viewport = {
  themeColor: "#080a12",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    // Font variables go on <html>, not <body>. Tailwind v4 resolves
    // @theme tokens against :root, so a variable declared on <body> is
    // out of scope by the time --font-display is computed and the whole
    // page silently falls back to system sans.
    <html
      lang="en"
      className={`${jakarta.variable} ${inter.variable} ${nastaliq.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-dvh antialiased">
        {/* Google AdSense for ads on the site itself; React hoists it into <head>. */}
        <AdsenseSiteScript />
        {children}
      </body>
    </html>
  );
}
