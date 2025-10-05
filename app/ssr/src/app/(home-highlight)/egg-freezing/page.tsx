import SharedPage from "@/app/(home-highlight)/component/page";
import { HIGHLIGHTS } from "@/app/(home-highlight)/constants";
import { OGParams } from "@/app/og/[...data]/route";
import { Metadata } from "next";
import type { FC } from "react";

type HighlightEggFreezingProps = {};

export async function generateMetadata(): Promise<Metadata> {
  const slug = "egg-freezing";
  const highlight = HIGHLIGHTS[slug];

  if (!highlight) return {};

  const ogParams: OGParams = {
    title: highlight.seo.title,
    accent: "blue",
    tag: "Highlight",
  };
  const ogParamsBase64 = btoa(JSON.stringify(ogParams));
  const ogUrl = `${process.env.SSR_URL}/og/${ogParamsBase64}`;

  return {
    title: highlight.seo.title,
    referrer: "origin-when-cross-origin",
    description: highlight.seo.description,
    icons: {
      icon: "/favicon.ico",
      apple: `${process.env.SSR_URL}/images/Zora-Health-Sq-Orange-300x300.png`,
    },
    publisher: "Zora Health",
    authors: [
      {
        name: "Zora Health",
        url: process.env.SSR_URL,
      },
    ],
    openGraph: {
      locale: "en_US",
      type: "article",
      title: highlight.seo.title,
      description: highlight.seo.description,
      url: ogUrl,
      siteName: "Zora Health",
      images: [
        {
          url: ogUrl,
          width: 800,
          height: 450,
          alt: "Zora Health",
          type: "image/png",
        },
      ],
    },
    keywords: [String(highlight.title || ""), highlight.name, "test", "health", "zora", "zora health", slug],
    alternates: {
      canonical: `${process.env.SSR_URL}/${slug}`,
    },
    metadataBase: new URL(process.env.SSR_URL ?? ""),
  };
}

const HighlightEggFreezing: FC<HighlightEggFreezingProps> = () => {
  return <SharedPage slug="egg-freezing" />;
};

export default HighlightEggFreezing;
