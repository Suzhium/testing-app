import { Metadata } from "next";
import { notFound } from "next/navigation";

import { fetchModuleDetail } from "@/api/ssr/learn/modules";
import { OGParams } from "@/app/og/[...data]/route";
import { nullUuid } from "@/constants/uuid";

import ModuleDetail from "./component";

export const generateMetadata = async ({ params }: { params: Promise<{ moduleId: string }> }): Promise<Metadata> => {
  const { moduleId } = await params;

  const module = await fetchModuleDetail(moduleId);

  if (module.data.id === nullUuid) return {};

  const ogParams: OGParams = {
    title: module.data.title,
    accent: "white",
    tag: "Module",
  };
  const ogParamsBase64 = btoa(JSON.stringify(ogParams));
  const ogUrl = `${process.env.SSR_URL}/og/${ogParamsBase64}`;

  return {
    title: module.data.title,
    generator: "Next.js",
    referrer: "origin-when-cross-origin",
    description: module.data.description,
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
      title: module.data.title,
      description: module.data.description,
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
    keywords: [
      "fertility",
      "menopause",
      "family health",
      "fertility treatments",
      "fertility clinics",
      "fertility support",
      "fertility pricing",
      "fertility payment plans",
      "trusted fertility clinics",
    ],
    alternates: {
      canonical: `${process.env.SSR_URL}/learn/modules/${module.data.slug}`,
    },
    metadataBase: new URL(process.env.SSR_URL ?? ""),
  };
};

const Page = async ({ params }: { params: Promise<{ moduleId: string }> }) => {
  const { moduleId } = await params;

  const module = await fetchModuleDetail(moduleId);

  if (module.data.id === nullUuid) return notFound();

  return <ModuleDetail initialData={module.data} />;
};

export default Page;
