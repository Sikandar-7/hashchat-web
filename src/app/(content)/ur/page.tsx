import type { Metadata } from "next";

import { Landing } from "@/components/landing";
import { site } from "@/lib/content";
import { hrefLangs, t } from "@/lib/i18n";

const copy = t("ur");

export const metadata: Metadata = {
  title: { absolute: copy.meta.title },
  description: copy.meta.description,
  alternates: { canonical: `${site.url}/ur`, languages: hrefLangs },
  // `openGraph` replaces the layout's whole object, so the type, site name
  // and image are repeated (without them a shared /ur link had no picture).
  openGraph: {
    type: "website",
    url: `${site.url}/ur`,
    siteName: site.name,
    locale: "ur_PK",
    title: copy.meta.title,
    description: copy.meta.description,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "hashChat — پوری ٹیم کا ایک واٹس ایپ اِن باکس",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: copy.meta.title,
    description: copy.meta.description,
    images: ["/og.png"],
  },
};

export default function UrduHomePage() {
  return <Landing locale="ur" />;
}
