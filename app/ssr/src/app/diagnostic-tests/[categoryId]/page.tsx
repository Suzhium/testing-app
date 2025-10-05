import Content from "@/app/diagnostic-tests/[categoryId]/component";
import { TESTS } from "@/app/diagnostic-tests/[categoryId]/constants";
import Seo from "@/app/diagnostic-tests/[categoryId]/seo";
import { OGParams } from "@/app/og/[...data]/route";
import { TTestCategory } from "@/types/diagnostic-tests";
import { Metadata } from "next";
import { FC } from "react";

type BloodTestPageProps = {
  params: Promise<{ categoryId: string }>;
};

export async function generateMetadata(props: { params: Promise<{ categoryId: string }> }): Promise<Metadata> {
  const params = await props.params;
  const { categoryId } = params;

  const testCategory = TESTS[categoryId as TTestCategory];

  if (!testCategory) return {};

  const ogParams: OGParams = {
    title: testCategory.title,
    accent: "blue",
    tag: "Test",
  };
  const ogParamsBase64 = btoa(JSON.stringify(ogParams));
  const ogUrl = `${process.env.SSR_URL}/og/${ogParamsBase64}`;

  return {
    title: testCategory.title,
    referrer: "origin-when-cross-origin",
    description: testCategory.description,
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
      title: testCategory.title,
      description: testCategory.description,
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
    keywords: [testCategory.title, "test", "health", "zora", "zora health", categoryId],
    alternates: {
      canonical: `${process.env.SSR_URL}/diagnostic-tests/${categoryId}`,
    },
    metadataBase: new URL(process.env.SSR_URL ?? ""),
  };
}

const BloodTestPage: FC<BloodTestPageProps> = async (props) => {
  const params = await props.params;

  return (
    <>
      <Seo params={params} />
      <Content />
    </>
  );
};

export default BloodTestPage;
