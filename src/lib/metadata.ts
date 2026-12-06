import type { Metadata } from "next";
import { profile } from "@/data/profile";
import { localePath, siteUrl } from "@/lib/utils";
import { LOCALES, type Locale } from "@/types";

const OG_LOCALES: Record<Locale, string> = { en: "en_US", km: "km_KH", ko: "ko_KR" };

/** Static 1200×630 share card with the profile photo (public/og-image.png). Absolute URL for crawlers. */
export const OG_IMAGE = {
  url: `${siteUrl}/og-image.png`,
  width: 1200,
  height: 630,
  type: "image/png",
  alt: "Horn Vanhong - Cybersecurity Student and Software Developer",
};

/** Overrides for the link-preview text only; the page <title> and description stay as they are. */
interface Social {
  title: string;
  description: string;
  twitterDescription?: string;
}

export function pageMetadata(lang: Locale, path: string, title: string, description: string, social?: Social): Metadata {
  const url = localePath(lang, path);
  const og = social ?? { title, description };
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: { ...Object.fromEntries(LOCALES.map((l) => [l, localePath(l, path)])), "x-default": localePath("en", path) },
    },
    openGraph: {
      type: "website",
      siteName: profile.brand,
      title: og.title,
      description: og.description,
      // Absolute, with the trailing slash for the home page (what people paste and share).
      url: `${siteUrl}${url === "/" ? "/" : url}`,
      locale: OG_LOCALES[lang],
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: og.title,
      description: social?.twitterDescription ?? og.description,
      images: [{ url: OG_IMAGE.url, alt: OG_IMAGE.alt }],
    },
  };
}
