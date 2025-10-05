import Component from "@/app/diagnostic-tests/[categoryId]/[testId]/component";
import Seo from "@/app/diagnostic-tests/[categoryId]/[testId]/seo";
import { TESTS } from "@/app/diagnostic-tests/[categoryId]/constants";
import { OGParams } from "@/app/og/[...data]/route";
import { TTestCategory } from "@/types/diagnostic-tests";
import { Metadata } from "next";
import { type FC } from "react";

type BloodTestPageProps = {
  params: Promise<{
    categoryId: string;
    testId: string;
  }>;
};

export async function generateMetadata({ params }: { params: Promise<{ categoryId: string; testId: string }> }): Promise<Metadata> {
  const { categoryId, testId } = await params;

  const testCategory = TESTS[categoryId as TTestCategory];
  const test = testCategory?.tests.find((t) => t.id === testId);

  if (!testCategory || !test) return {};

  const ogParams: OGParams = {
    title: test.name,
    accent: "blue",
    tag: `${testCategory.label} Test`,
  };
  const ogParamsBase64 = btoa(JSON.stringify(ogParams));
  const ogUrl = `${process.env.SSR_URL}/og/${ogParamsBase64}`;

  return {
    title: test.name,
    referrer: "origin-when-cross-origin",
    description: test.description,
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
      title: test.name,
      description: test.description,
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
    keywords: [test.name, "test", "health", "zora", "zora health", categoryId],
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
      <Component />
    </>
  );
};

export default BloodTestPage;
