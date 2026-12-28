import type { Metadata } from "next";

import { site } from "./content";

/**
 * Title, description, canonical and share card for an English page. The root
 * template adds " — hashChat" (11 characters) to `title`, so keep it under
 * about 49. `shareTitle` is what a link preview shows, in full.
 */
export function pageMeta({
  path,
  title,
  shareTitle,
  description,
  type = "article",
}: {
  path: `/${string}`;
  title: string;
  shareTitle: string;
  description: string;
  type?: "article" | "website";
}): Metadata {
  const url = `${site.url}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type,
      url,
      title: shareTitle,
      description,
      images: [{ url: "/og.png", width: 1200, height: 630 }],
    },
  };
}
