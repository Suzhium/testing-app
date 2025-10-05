import { fetchDirectoryBySlug } from "@/api/ssr/directories/directory";
import DirectoryPageComponent from "@/app/(directories)/directory/[...slug]/component";
import Seo from "@/app/(directories)/directory/[...slug]/seo";
import { OGParams } from "@/app/og/[...data]/route";
import { TCommonApiResponse } from "@/types/common";
import { TDirectory } from "@/types/directories-directory";
import { Metadata } from "next";
import { notFound } from "next/navigation";

type LayoutProps = {
  params: Promise<{ slug: Array<string> }>;
};

export const generateMetadata = async ({ params }: LayoutProps): Promise<Metadata> => {
  const { slug } = await params;

  const data = await fetchDirectoryBySlug(slug.join("/"));

  const ogParams: OGParams = {
    title: data.data.title,
    accent: "blue",
    tag: "Directory",
  };
  const ogParamsBase64 = btoa(JSON.stringify(ogParams));
  const ogUrl = `${process.env.SSR_URL}/og/${ogParamsBase64}`;
  const ogPageUrl = `${process.env.SSR_URL}/directory/${data.data.slug}`;

  return {
    title: data.data.title,
    generator: "Next.js",
    referrer: "origin-when-cross-origin",
    description: data.data.description,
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
      title: data.data.title,
      description: data.data.description,
      url: ogPageUrl,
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
    // keywords: data.data.tags,
    alternates: {
      canonical: ogPageUrl,
    },
    metadataBase: new URL(process.env.SSR_URL ?? ""),
  };
};

export default async function DirectoryPage({ params }: LayoutProps) {
  const { slug } = await params;
  let data: TCommonApiResponse<TDirectory>;

  try {
    data = await fetchDirectoryBySlug(slug.join("/"));
  } catch (_e) {
    return notFound();
  }

  return (
    <>
      <Seo data={data.data} />
      <DirectoryPageComponent data={data.data} />
    </>
  );
}
