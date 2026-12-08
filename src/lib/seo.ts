import type { Metadata } from "next";
import { COMPANY } from "@/data/company";

interface PageSeoOptions {
  title: string;
  description: string;
  path: string;
  image?: string;
  keywords?: string[];
  absoluteTitle?: boolean;
}

export function buildPageMetadata({
  title,
  description,
  path,
  image = "/images/mice-event.jpg",
  keywords,
  absoluteTitle = false,
}: PageSeoOptions): Metadata {
  const canonicalUrl = `${COMPANY.domain}${path}`;
  const fullTitle = absoluteTitle ? title : `${title} | ${COMPANY.name}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: canonicalUrl,
      siteName: COMPANY.name,
      title: fullTitle,
      description,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: fullTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}
