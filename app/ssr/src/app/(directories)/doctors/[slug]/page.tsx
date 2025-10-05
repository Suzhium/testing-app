import { fetchDoctorBySlug } from "@/api/ssr/directories/doctors";
import { OGParams } from "@/app/og/[...data]/route";
import { nullUuid } from "@/constants/uuid";
import { normalizeRightSingleQuote } from "@/lib/string";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { type FC } from "react";
import DoctorDetailPageComponent from "./component";
import Seo from "./components/seo";

type DoctorDetailPageProps = { params: Promise<{ slug: string }> };

export const generateMetadata = async ({ params }: DoctorDetailPageProps): Promise<Metadata> => {
  const { slug } = await params;

  const doctorData = await fetchDoctorBySlug(slug);

  if (doctorData.data.id === nullUuid) return {};

  const name = normalizeRightSingleQuote(doctorData.data.full_name);
  const fullBio = normalizeRightSingleQuote(doctorData.data.full_bio);

  const ogParams: OGParams = {
    title: name,
    accent: "blue",
    tag: "Doctor",
  };
  const ogParamsBase64 = btoa(JSON.stringify(ogParams));
  const ogUrl = `${process.env.SSR_URL}/og/${ogParamsBase64}`;

  return {
    title: name,
    // generator: "Next.js",
    referrer: "origin-when-cross-origin",
    description: fullBio,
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
      title: name,
      description: fullBio,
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
      name,
      "doctor",
      "health",
      "zora",
      "zora health",
      "directories",
      "doctors",
      "directories doctors",
      ...(doctorData.data.treatments?.map((specialty) => specialty.label) ?? []),
    ],
    alternates: {
      canonical: `${process.env.SSR_URL}/doctors/${doctorData.data.slug}`,
    },
    metadataBase: new URL(process.env.SSR_URL ?? ""),
  };
};

const DoctorDetailPage: FC<DoctorDetailPageProps> = async ({ params }) => {
  try {
    const { slug } = await params;
    const response = await fetchDoctorBySlug(slug);

    if (!response) return notFound();

    return (
      <>
        <Seo data={response.data} />
        <DoctorDetailPageComponent />
      </>
    );
  } catch (error) {
    console.error("Error fetching doctor details:", error);
    return notFound(); // Handle the error by showing a 404 page or a fallback UI
  }
};

export default DoctorDetailPage;
