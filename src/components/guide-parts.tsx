import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { founder, setupVideos } from "@/lib/content";
import { guides, type GuideSlug, type GuideSource } from "@/lib/guides";
import { tools, type ToolSlug } from "@/lib/tools";

/**
 * The parts every guide shares: who wrote it and when, a figure frame, and
 * the closing block with a free tool and the official pages to check us
 * against (added 28 Dec 2026). Dates and sources come from src/lib/guides.ts.
 */

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

export function Byline({
  published,
  updated,
  minutes,
}: {
  published: string;
  updated: string;
  minutes?: number;
}) {
  return (
    <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 border-y border-line/60 py-3 text-sm text-ink-faint">
      <span>
        By{" "}
        <Link href="/about#author" className="text-ink-muted underline underline-offset-4 hover:text-ink">
          {founder.name}
        </Link>
        , who builds hashChat
      </span>
      <span>
        {updated !== published ? "Checked and updated " : "Published "}
        <time dateTime={updated}>{formatDate(updated)}</time>
      </span>
      {minutes ? <span>{minutes} min read</span> : null}
    </p>
  );
}

export function GuideByline({ slug }: { slug: GuideSlug }) {
  const g = guides[slug];
  return <Byline published={g.published} updated={g.updated} minutes={g.minutes} />;
}

/** A picture, diagram or example with a caption under it. */
export function Figure({
  caption,
  children,
  bare = false,
}: {
  caption: ReactNode;
  children: ReactNode;
  /** No frame, for something that brings its own (a photo, a video). */
  bare?: boolean;
}) {
  return (
    <figure className="mt-8">
      <div className={bare ? "" : "rounded-2xl border border-line bg-surface/60 p-5 sm:p-7"}>
        {children}
      </div>
      <figcaption className="mt-3 text-sm leading-relaxed text-ink-faint">{caption}</figcaption>
    </figure>
  );
}

/** Pictures of the hashChat app with made-up customers (public/guides). */
export const shots = {
  inbox: {
    src: "/guides/app-inbox.webp",
    alt: "A team inbox on a phone: a list of customer chats, each with its last message, unread count and status.",
  },
  chat: {
    src: "/guides/app-chat.webp",
    alt: "One customer chat on a phone, with the name of the team member it is assigned to under the customer's name.",
  },
  broadcast: {
    src: "/guides/app-broadcast.webp",
    alt: "The last step before sending a broadcast: the template preview, how many contacts it goes to, and the send button.",
  },
} as const;

export function AppShots({
  names,
  caption,
}: {
  names: readonly (keyof typeof shots)[];
  caption: ReactNode;
}) {
  return (
    <Figure caption={caption}>
      <div className="flex flex-wrap justify-center gap-6">
        {names.map((n) => (
          <Image
            key={n}
            src={shots[n].src}
            alt={shots[n].alt}
            width={540}
            height={1042}
            sizes="260px"
            className="h-auto w-full max-w-[260px]"
          />
        ))}
      </div>
    </Figure>
  );
}

/** One of the two setup videos from the home page, inside the guide it belongs to. */
export function SetupVideo({
  name,
  label,
  caption,
}: {
  name: keyof typeof setupVideos;
  label: string;
  caption: ReactNode;
}) {
  const v = setupVideos[name];
  return (
    <Figure bare caption={caption}>
      <video
        className="aspect-[9/16] w-full max-w-[280px] rounded-3xl border border-line bg-surface object-cover"
        src={v.src}
        poster={v.poster}
        controls
        preload="none"
        playsInline
        aria-label={label}
      />
    </Figure>
  );
}

export function ToolCard({ slug }: { slug: ToolSlug }) {
  const tool = tools[slug];
  return (
    <Link
      href={`/tools/${slug}`}
      className="block rounded-2xl border border-line bg-surface/60 p-6 transition hover:border-brand-sky"
    >
      <p className="text-sm text-brand-teal">Free tool, no sign-up</p>
      <p className="mt-1 font-display text-xl font-bold text-ink">{tool.label}</p>
      <p className="mt-2 leading-relaxed text-ink-muted">{tool.summary}</p>
    </Link>
  );
}

export function Sources({ items }: { items: readonly GuideSource[] }) {
  if (items.length === 0) return null;
  return (
    <section>
      <h2 className="font-display text-2xl font-bold">Check it yourself</h2>
      <p className="mt-4 leading-relaxed text-ink-muted">
        The rules on this page come from these official pages. If one of them says something
        different from us, believe them and{" "}
        <Link href="/contact" className="text-brand-sky hover:underline">
          tell us
        </Link>
        , so we can correct it.
      </p>
      <ul className="mt-4 space-y-2 text-ink-muted">
        {items.map((s) => (
          <li key={s.url}>
            <a
              href={s.url}
              target="_blank"
              rel="noopener"
              className="text-brand-sky hover:underline"
            >
              {s.name}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** The free tool that goes with a guide, then its sources. Sits before "Read next". */
export function GuideEnd({ slug }: { slug: GuideSlug }) {
  const g = guides[slug];
  return (
    <>
      {g.tool ? <ToolCard slug={g.tool} /> : null}
      <Sources items={g.sources} />
    </>
  );
}
