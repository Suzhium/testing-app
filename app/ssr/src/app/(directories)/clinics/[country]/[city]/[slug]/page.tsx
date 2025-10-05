import { fetchClinicBySlug } from "@/api/ssr/directories/clinics";
import { OGParams } from "@/app/og/[...data]/route";
import { nullUuid } from "@/constants/uuid";
import { kebabCase } from "lodash-es";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { type FC } from "react";
import ClinicDetailPageComponent from "./component";
import Seo from "./components/seo";

type ClinicDetailPageProps = { params: Promise<{ slug: string }> };

export const generateMetadata = async ({ params }: ClinicDetailPageProps): Promise<Metadata> => {
  const { slug } = await params;

  const clinicData = await fetchClinicBySlug(slug);

  if (clinicData.data.id === nullUuid) return {};

  const ogParams: OGParams = {
    title: clinicData.data.full_name,
    accent: "blue",
    tag: "Clinic",
  };
  const ogParamsBase64 = btoa(JSON.stringify(ogParams));
  const ogUrl = `${process.env.SSR_URL}/og/${ogParamsBase64}`;

  const country = kebabCase(clinicData.data.location?.country || "country");
  const city = kebabCase(clinicData.data.location?.city || "city");

  return {
    title: clinicData.data.full_name,
    // generator: "Next.js",
    referrer: "origin-when-cross-origin",
    description: clinicData.data.full_bio,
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
      title: clinicData.data.full_name,
      description: clinicData.data.full_bio,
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
      clinicData.data.full_name,
      "clinic",
      "health",
      "zora",
      "zora health",
      "directories",
      "clinics",
      "directories clinics",
      ...(clinicData.data.treatments?.map((specialty) => specialty.label) ?? []),
    ],
    alternates: {
      canonical: `${process.env.SSR_URL}/clinics/${country}/${city}/${clinicData.data.slug}`,
    },
    metadataBase: new URL(process.env.SSR_URL ?? ""),
  };
};

const ClinicDetailPage: FC<ClinicDetailPageProps> = async ({ params }) => {
  try {
    const { slug } = await params;
    const response = await fetchClinicBySlug(slug);

    if (!response) return notFound();

    return (
      <>
        <Seo data={response.data} />
        <ClinicDetailPageComponent />
      </>
    );
  } catch (error) {
    console.error("Error fetching clinic details:", error);
    return notFound(); // Handle the error by showing a 404 page or a fallback UI
  }
};

export default ClinicDetailPage;
