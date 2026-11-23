import type { Metadata } from "next";
import Link from "next/link";
import { Play } from "lucide-react";

import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { androidApp } from "@/components/structured-data";
import { site } from "@/lib/content";

import { AutoDownload } from "./auto-download";

/**
 * The Android app download page.
 *
 * The old hashChat app (a web view of app.hashchat.uk) shows an "update"
 * notice that sends people here, in the phone's browser. Since 21 Oct 2026
 * the app is on Google Play, so on an Android phone this page opens the
 * Play listing by itself; Play installs it, or shows "Update" over the
 * old app.
 *
 * Google Play is the only way in. The sideloaded APK that used to be
 * offered here was retired on 23 Nov 2026 (owner's call: the app is
 * distributed through Play). An older copy installed from the website is
 * signed with the same key and package name, so Play's "Update" installs
 * over it and login and chats stay.
 */
const PAGE_PATH = "/download";
const PAGE_URL = `${site.url}${PAGE_PATH}`;

export const metadata: Metadata = {
  title: "Download the Android app",
  description: `Get ${site.name} for Android on Google Play: your team's shared WhatsApp Business inbox, calls, contacts and broadcasts on the phone, with push notifications.`,
  alternates: { canonical: PAGE_URL },
};

/**
 * What the app does, kept to what the Play listing (and the app) actually
 * offer — see Desktop/HashChat/hashChat-PlayStore/full-description.txt.
 */
const FEATURES = [
  "Every customer chat of the team's WhatsApp Business number, with push notifications",
  "Photos, videos, voice notes and documents up to 100 MB; several at once",
  "Quick replies, also with a photo, video, voice note or file — type / to pick one",
  "Answer WhatsApp Business calls, even with the phone locked",
  "Contacts, sales pipelines and broadcasts",
  "Recent chats open even on a weak connection",
] as const;

const STEPS = [
  "Tap “Get it on Google Play” — the Play Store opens on hashChat.",
  "Tap Install — or Update, if you already have hashChat. Your login and chats stay as they are.",
  "Play keeps the app up to date from now on.",
] as const;

export default function DownloadPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      androidApp,
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: site.name, item: site.url },
          { "@type": "ListItem", position: 2, name: "Android app", item: PAGE_URL },
        ],
      },
    ],
  };
  return (
    <>
      <script
        type="application/ld+json"
        // Our own static content; no user input reaches it.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteNav locale="en" />
      <AutoDownload href={site.playStore} />

      <main className="mx-auto max-w-2xl px-5 py-16 sm:py-24">
        <p className="text-sm text-ink-faint">
          <Link href="/" className="hover:text-ink-muted">
            hashChat
          </Link>{" "}
          · Android app
        </p>

        <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
          Download hashChat for Android
        </h1>

        <p className="mt-5 text-lg leading-relaxed text-ink-muted">
          hashChat is on Google Play. On an Android phone the Play Store opens
          by itself; if it doesn&apos;t, tap the button below.
        </p>

        <div className="mt-8 flex flex-col items-start gap-4">
          <a
            href={site.playStore}
            className="inline-flex items-center gap-2 rounded-full bg-brand-teal px-6 py-3 font-semibold text-black transition-opacity hover:opacity-90"
          >
            <Play className="size-5 fill-current" aria-hidden />
            Get it on Google Play
          </a>
        </div>

        <section className="mt-12">
          <h2 className="font-display text-xl font-bold">What the app does</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-ink-muted">
            {FEATURES.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <p className="mt-4 leading-relaxed text-ink-muted">
            It works with a {site.name} account: sign up at{" "}
            <Link href="/" className="underline hover:text-ink">
              hashchat.uk
            </Link>
            , or ask your workspace owner for an invite.
          </p>
        </section>

        <section className="mt-12 rounded-2xl border border-line bg-surface/60 p-7">
          <h2 className="font-display text-xl font-bold">Installing it</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 leading-relaxed text-ink-muted">
            {STEPS.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </section>
      </main>

      <SiteFooter locale="en" />
    </>
  );
}
