import type { Metadata } from "next";
import Link from "next/link";

import { SizeBars } from "@/components/guide-figures";
import { GuideByline, GuideEnd } from "@/components/guide-parts";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { founder, site, waLink } from "@/lib/content";
import { guides } from "@/lib/guides";

/**
 * What the WhatsApp Business API accepts as photos, videos, voice notes and
 * files, and why a send fails.
 *
 * Meta's facts, read 19 Dec 2026:
 * https://developers.facebook.com/documentation/business-messaging/whatsapp/business-phone-numbers/media
 * (updated 30 Oct 2026)
 *   - image: JPEG, PNG, static WebP, 5 MB, 8-bit RGB/RGBA; WebP becomes JPEG;
 *     animated WebP and an edge over 4,096 px are rejected
 *   - video: MP4, 3GP, 16 MB; H.264 + AAC only, one audio stream or none;
 *     Android clients don't play H.264 "High" with B-frames: use "Main"
 *     without B-frames or "Baseline", moov before mdat (-movflags faststart)
 *   - audio: AAC, AMR, MP3, M4A, OGG (OPUS only, mono input), 16 MB
 *   - document: TXT, XLS/X, DOC/X, PPT/X, PDF, 100 MB
 *   - sticker: WebP, static 100 KB, animated 500 KB
 *   - MIME mismatch (131053) is a common error
 *   - customer files over 100 MB: webhook error 131052
 *   - media ids from webhooks can be downloaded for 7 days
 * https://developers.facebook.com/documentation/business-messaging/whatsapp/messages/audio-messages
 * (updated 4 Nov 2026): voice message = OGG/OPUS; play icon only at 512 KB
 * or less, else a download icon; transcription follows the user's setting;
 * "played" status webhook from 17 Mar 2026.
 * .../messages/image-messages: caption "Maximum 1024 characters".
 * hashChat's side is the panel's own code (wacrm src/lib/storage/
 * upload-media.ts MEDIA_MAX_BYTES_BY_KIND: 5 / 16 / 16 / 100 MB) and its
 * copy of incoming media.
 */

const SLUG = "whatsapp-api-media-file-size-limits";
const PAGE_URL = `${site.url}/${SLUG}`;
/** First live / last real change to what the page says — src/lib/guides.ts. */
const { published: PUBLISHED, updated: UPDATED } = guides[SLUG];

export const metadata: Metadata = {
  title: "WhatsApp API File Size Limits: Photos, Video, Files",
  description:
    "What the WhatsApp Business API accepts: photos up to 5 MB, video and audio up to 16 MB, documents up to 100 MB, and why a video fails to send.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "article",
    url: PAGE_URL,
    title: "WhatsApp API file size limits",
    description:
      "Photos 5 MB, video and audio 16 MB, documents 100 MB — and why sends fail.",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
};

/** Meta's supported-media table, in plain words. */
const LIMITS = [
  {
    kind: "Photos",
    types: "JPEG, PNG, WebP (still images only)",
    max: "5 MB",
  },
  {
    kind: "Videos",
    types: "MP4, 3GP — H.264 video with AAC sound",
    max: "16 MB",
  },
  {
    kind: "Audio and voice notes",
    types: "AAC, AMR, MP3, M4A, OGG (Opus)",
    max: "16 MB",
  },
  {
    kind: "Documents",
    types: "PDF, Word, Excel, PowerPoint, plain text",
    max: "100 MB",
  },
  {
    kind: "Stickers",
    types: "WebP",
    max: "100 KB still, 500 KB animated",
  },
] as const;

const FAQ = [
  {
    q: "What is the maximum file size on the WhatsApp Business API?",
    a: "It depends on the kind of file. Photos can be up to 5 MB, videos and audio up to 16 MB, and documents such as PDFs, Word and Excel files up to 100 MB. Stickers are 100 KB, or 500 KB if animated.",
  },
  {
    q: "Why won't my video send on the WhatsApp API?",
    a: "Usually one of three things: it is over 16 MB, it is not H.264 video with AAC sound, or it has more than one audio track. Meta also notes that Android phones don't play H.264 video made with the High profile and B-frames, so a video can send and still fail to play. Re-encoding it as H.264 Main or Baseline, smaller, fixes all of these.",
  },
  {
    q: "Can customers send me files bigger than 16 MB?",
    a: "Yes. A customer can send a file of up to 100 MB to a number on the API. Anything bigger does not arrive: the platform gets an error from Meta instead, and Meta's advice is to ask the customer to send a smaller file.",
  },
  {
    q: "Why does my voice note show as a music file?",
    a: "WhatsApp shows audio as a voice note only when it is sent as one, as an OGG file encoded with Opus. Other formats arrive as a plain audio file with a download icon. Even a proper voice note shows a download icon instead of a play button when it is bigger than 512 KB.",
  },
  {
    q: "How long can a caption be?",
    a: "Up to 1,024 characters on a photo, video or document. Audio and voice notes can't have a caption.",
  },
] as const;

export default function MediaLimitsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${PAGE_URL}/#article`,
        headline: "WhatsApp API file size limits for photos, video, voice notes and documents",
        description:
          "What the WhatsApp Business API accepts as media, Meta's size limits for each kind, and why a send fails.",
        datePublished: PUBLISHED,
        dateModified: UPDATED,
        inLanguage: "en-PK",
        author: {
          "@id": `${site.url}/#person`,
          "@type": "Person",
          name: founder.name,
        },
        publisher: { "@id": `${site.url}/#organization` },
        mainEntityOfPage: PAGE_URL,
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${PAGE_URL}/#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "hashChat", item: site.url },
          { "@type": "ListItem", position: 2, name: "Guides", item: `${site.url}/guides` },
          { "@type": "ListItem", position: 3, name: "File size limits", item: PAGE_URL },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${PAGE_URL}/#faq`,
        mainEntity: FAQ.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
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
          ·{" "}
          <Link href="/guides" className="hover:text-ink-muted">
            Guides
          </Link>
        </p>

        <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
          WhatsApp API file size limits: photos, video, voice notes and files
        </h1>

        <p className="mt-5 text-lg leading-relaxed text-ink-muted">
          On the WhatsApp Business API, a photo, a video and a PDF each have
          their own limit, and a file that is the right size can still fail
          for its format. Here is what Meta accepts, and what to do when a
          send doesn&rsquo;t go through.
        </p>

        <GuideByline slug="whatsapp-api-media-file-size-limits" />

        <div className="prose-invert mt-12 space-y-12">
          <section>
            <h2 className="font-display text-2xl font-bold">The limits</h2>
            <p className="mt-4 leading-relaxed text-ink-muted">
              These are Meta&rsquo;s limits for what a business sends through
              the API:
            </p>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-line">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-line bg-surface-2">
                  <tr>
                    <th className="px-4 py-3 font-semibold">What</th>
                    <th className="px-4 py-3 font-semibold">Formats</th>
                    <th className="px-4 py-3 font-semibold">Largest</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {LIMITS.map((l) => (
                    <tr key={l.kind}>
                      <th scope="row" className="px-4 py-3 align-top font-medium text-ink">
                        {l.kind}
                      </th>
                      <td className="px-4 py-3 align-top text-ink-muted">{l.types}</td>
                      <td className="px-4 py-3 align-top text-ink">{l.max}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 leading-relaxed text-ink-muted">
              A photo, video or document can carry a caption of up to 1,024
              characters. Audio and voice notes can&rsquo;t have one.
            </p>
            <SizeBars />
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">Photos</h2>
            <p className="mt-4 leading-relaxed text-ink-muted">
              JPEG and PNG are the safe choices. A still WebP image is accepted
              too, and WhatsApp turns it into a JPEG on the way. An animated
              WebP is refused as a photo, and so is any image more than 4,096
              pixels on one side — a full-size picture straight from a modern
              phone camera can be. Meta also wants images in ordinary 8-bit
              colour (RGB, or RGBA with transparency), which is what almost
              every phone and design tool exports.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">
              Videos, and why they fail
            </h2>
            <p className="mt-4 leading-relaxed text-ink-muted">
              Video is where most failed sends come from, because the format
              matters as much as the size. Meta accepts MP4 and 3GP files up
              to 16 MB, and only with{" "}
              <strong className="text-ink">H.264 video and AAC sound</strong>,
              with one audio track or none. A video exported with a different
              codec, or with two audio tracks, is refused even when it is
              small.
            </p>
            <p className="mt-4 leading-relaxed text-ink-muted">
              There is a second trap. Meta notes that WhatsApp on Android
              doesn&rsquo;t play H.264 video encoded with the{" "}
              <strong className="text-ink">&ldquo;High&rdquo; profile and
              B-frames</strong>, which many editing apps use by default. The
              video sends, and then fails to play for a large share of
              customers in Pakistan, where most phones run Android. Meta&rsquo;s
              advice is to encode with the &ldquo;Main&rdquo; profile without
              B-frames, or the &ldquo;Baseline&rdquo; profile, and to put the
              file&rsquo;s index at the start so it can play before it has
              fully downloaded.
            </p>
            <p className="mt-4 leading-relaxed text-ink-muted">
              If a video is over 16 MB, it has to get smaller: shorter, a lower
              resolution, or re-encoded. For a long video, a link to where it
              is hosted — your website or a video platform — is often the
              better message anyway.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">
              Voice notes and audio
            </h2>
            <p className="mt-4 leading-relaxed text-ink-muted">
              WhatsApp treats a{" "}
              <strong className="text-ink">voice note</strong> and an{" "}
              <strong className="text-ink">audio file</strong> differently. A
              voice note shows your business&rsquo;s profile picture with a
              microphone, downloads by itself, and can be turned into text if
              the customer has voice message transcripts switched on. For that,
              Meta needs an OGG file encoded with Opus, sent as a voice
              message.
            </p>
            <p className="mt-4 leading-relaxed text-ink-muted">
              Anything else — an MP3, an M4A, a recording from another app —
              arrives as a plain audio file with a music icon, which the
              customer has to download before it plays. One more detail: even
              a proper voice note shows a play button only if it is{" "}
              <strong className="text-ink">512 KB or smaller</strong>. Above
              that, WhatsApp shows a download arrow instead. Keep voice notes
              short and they behave the way customers expect.
            </p>
            <p className="mt-4 leading-relaxed text-ink-muted">
              Since 17 March 2026, Meta also tells the business when a customer
              first plays a voice note it sent — the voice-note version of
              blue ticks.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">
              Documents: up to 100 MB
            </h2>
            <p className="mt-4 leading-relaxed text-ink-muted">
              Documents get the biggest allowance: PDF, Word, Excel,
              PowerPoint and plain text files can be up to 100 MB. A
              catalogue, a price list or an invoice as a PDF is the usual
              case. The customer sees the file name, so name the file for
              them — &ldquo;Price list December.pdf&rdquo; reads better than
              &ldquo;scan_0042.pdf&rdquo;.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">
              Files customers send you
            </h2>
            <p className="mt-4 leading-relaxed text-ink-muted">
              Customers can send a number on the API files of up to{" "}
              <strong className="text-ink">100 MB</strong>. A bigger file
              doesn&rsquo;t arrive; the platform gets an error from Meta
              instead, and Meta&rsquo;s advice is to ask the customer to send
              something smaller.
            </p>
            <p className="mt-4 leading-relaxed text-ink-muted">
              What does arrive doesn&rsquo;t stay with Meta for long: a file a
              customer sends can be downloaded from WhatsApp&rsquo;s servers
              for seven days. A platform that only shows Meta&rsquo;s copy
              will lose old photos and documents after a week, so it is worth
              asking any provider whether it keeps its own.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">
              When a send fails: a checklist
            </h2>
            <ul className="mt-4 space-y-3 leading-relaxed text-ink-muted">
              <li>
                <strong className="text-ink">Size.</strong> Photo over 5 MB,
                video or audio over 16 MB, document over 100 MB.
              </li>
              <li>
                <strong className="text-ink">Format.</strong> A video that
                isn&rsquo;t H.264 with AAC sound, an animated WebP sent as a
                photo, an OGG that isn&rsquo;t Opus.
              </li>
              <li>
                <strong className="text-ink">The file&rsquo;s real type.</strong>{" "}
                Meta lists a mismatched file type as a common error: a file
                renamed to .jpg is still whatever it was before. Export it
                again in the right format instead of renaming it.
              </li>
              <li>
                <strong className="text-ink">Image dimensions.</strong> More
                than 4,096 pixels on a side. Resize it.
              </li>
              <li>
                <strong className="text-ink">It sent but won&rsquo;t play.</strong>{" "}
                A video in H.264 High with B-frames. Re-encode it as Main or
                Baseline.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">
              Questions people ask
            </h2>
            <div className="mt-6 divide-y divide-line rounded-2xl border border-line bg-surface/60">
              {FAQ.map((f) => (
                <details key={f.q} className="group px-6 py-5">
                  <summary className="cursor-pointer font-medium [&::-webkit-details-marker]:hidden">
                    {f.q}
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {f.a}
                  </p>
                </details>
              ))}
            </div>
            <p className="mt-6 text-sm leading-relaxed text-ink-faint">
              Source: Meta&rsquo;s WhatsApp Cloud API documentation on{" "}
              <a
                href="https://developers.facebook.com/documentation/business-messaging/whatsapp/business-phone-numbers/media"
                className="underline underline-offset-4 hover:text-ink-muted"
                rel="noopener noreferrer"
                target="_blank"
              >
                supported media
              </a>{" "}
              and{" "}
              <a
                href="https://developers.facebook.com/documentation/business-messaging/whatsapp/messages/audio-messages"
                className="underline underline-offset-4 hover:text-ink-muted"
                rel="noopener noreferrer"
                target="_blank"
              >
                audio messages
              </a>
              , checked 19 December 2026.
            </p>
          </section>

          <GuideEnd slug="whatsapp-api-media-file-size-limits" />

          <section>
            <h2 className="font-display text-2xl font-bold">Read next</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <Link
                href="/how-to-send-whatsapp-broadcast-pakistan"
                className="rounded-2xl border border-line bg-surface/60 p-5 transition hover:border-brand-sky"
              >
                <p className="font-medium text-ink">Sending a broadcast</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  Templates, opt-in, and sends that don&rsquo;t get a number
                  blocked.
                </p>
              </Link>
              <Link
                href="/whatsapp-template-rejected"
                className="rounded-2xl border border-line bg-surface/60 p-5 transition hover:border-brand-sky"
              >
                <p className="font-medium text-ink">Template rejected?</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  Meta&rsquo;s common reasons, and how to fix and appeal.
                </p>
              </Link>
              <Link
                href="/whatsapp-business-api-pakistan"
                className="rounded-2xl border border-line bg-surface/60 p-5 transition hover:border-brand-sky"
              >
                <p className="font-medium text-ink">Getting the API</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  What a business in Pakistan needs, and what it costs.
                </p>
              </Link>
            </div>
          </section>

          <section className="rounded-2xl border border-line bg-surface/60 p-7">
            <h2 className="font-display text-xl font-bold">
              Where hashChat fits
            </h2>
            <p className="mt-3 leading-relaxed text-ink-muted">
              hashChat&rsquo;s inbox checks a file against these limits before
              it uploads anything — photos 5 MB, video and audio 16 MB,
              documents 100 MB — so your team finds out straight away instead
              of after a failed send. Files customers send are saved in
              hashChat, so they are still there after WhatsApp&rsquo;s seven
              days.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={`${site.appUrl}/signup`}
                className="brand-gradient rounded-xl px-5 py-3 text-center text-sm font-semibold text-white"
              >
                Create account
              </a>
              <a
                href={waLink(
                  "Assalam o alaikum — WhatsApp API par video/files bhejne ke baare mein sawal hai.",
                )}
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
