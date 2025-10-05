import { Metadata } from "next";
import { notFound } from "next/navigation";

import { fetchCourseDetail } from "@/api/ssr/learn/courses";
import { OGParams } from "@/app/og/[...data]/route";
import { nullUuid } from "@/constants/uuid";

import CourseDetail from "./component";

export const generateMetadata = async ({ params }: { params: Promise<{ courseId: string }> }): Promise<Metadata> => {
  const { courseId } = await params;

  const course = await fetchCourseDetail(courseId);

  if (course.data.id === nullUuid) return {};

  const ogParams: OGParams = {
    title: course.data.name,
    accent: "blue",
    tag: "Course",
  };
  const ogParamsBase64 = btoa(JSON.stringify(ogParams));
  const ogUrl = `${process.env.SSR_URL}/og/${ogParamsBase64}`;

  return {
    title: course.data.name,
    generator: "Next.js",
    referrer: "origin-when-cross-origin",
    description: course.data.description,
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
      title: course.data.name,
      description: course.data.description,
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
    keywords: course.data.tags,
    alternates: {
      canonical: `${process.env.SSR_URL}/learn/courses/${course.data.slug}`,
    },
    metadataBase: new URL(process.env.SSR_URL ?? ""),
  };
};

const Page = async ({ params }: { params: Promise<{ courseId: string }> }) => {
  const { courseId } = await params;

  const course = await fetchCourseDetail(courseId);

  if (course.data.id === nullUuid) return notFound();

  return <CourseDetail initialData={course.data} />;
};

export default Page;
