import { XmlElement, toXML } from "jstoxml";
import { NextResponse } from "next/server";

import { fetchClinicList } from "@/api/ssr/directories/clinics";
import { fetchDirectoryList } from "@/api/ssr/directories/directory";
import { fetchDoctorList } from "@/api/ssr/directories/doctors";
import { fetchCourses } from "@/api/ssr/learn/courses";
import { fetchModules } from "@/api/ssr/learn/modules";
import { kebabCase } from "lodash-es";

const LIMIT = 1000;

export const dynamic = "force-dynamic";
export async function GET(_: Request) {
  // Get total pages of courses and modules
  const results = await Promise.allSettled([
    fetchCourses({ limit: LIMIT, page: 1 }),
    fetchModules({ limit: LIMIT, page: 1 }),
    fetchDoctorList({ limit: LIMIT, page: 1 }),
    fetchClinicList({ limit: LIMIT, page: 1 }),
    fetchDirectoryList({ limit: LIMIT, page: 1 }),
  ]);

  const courses = results[0].status === "fulfilled" ? results[0].value : { data: [] };
  const modules = results[1].status === "fulfilled" ? results[1].value : { data: [] };
  const doctors = results[2].status === "fulfilled" ? results[2].value : { data: [] };
  const clinics = results[3].status === "fulfilled" ? results[3].value : { data: [] };
  const directories = results[4].status === "fulfilled" ? results[4].value : { data: [] };

  // Generate sitemap for courses
  const courseSitemaps: XmlElement[] = [];
  for (const course of courses?.data || []) {
    if (!course.slug) continue;

    courseSitemaps.push({
      url: { loc: `${process.env.SSR_URL}/learn/courses/${course.slug}` },
    });
  }

  // Generate sitemap for modules
  const moduleSitemaps: XmlElement[] = [];
  for (const module of modules?.data || []) {
    if (!module.slug) continue;

    moduleSitemaps.push({
      url: { loc: `${process.env.SSR_URL}/learn/modules/${module.slug}`, lastmod: module.updated_at },
    });
  }

  // Generate sitemap for doctors
  const doctorSitemaps: XmlElement[] = [];
  for (const doctor of doctors?.data || []) {
    if (!doctor.slug) continue;

    doctorSitemaps.push({
      url: { loc: `${process.env.SSR_URL}/doctors/${doctor.slug}`, lastmod: doctor.updated_at },
    });
  }

  // Generate sitemap for clinics
  const clinicSitemaps: XmlElement[] = [];
  for (const clinic of clinics?.data || []) {
    if (!clinic.slug) continue;

    const country = kebabCase(clinic.location?.country || "country");
    const city = kebabCase(clinic.location?.city || "city");

    clinicSitemaps.push({
      url: { loc: `${process.env.SSR_URL}/clinics/${country}/${city}/${clinic.slug}`, lastmod: clinic.updated_at },
    });
  }

  // Generate sitemap for directories
  const directorySitemaps: XmlElement[] = [];
  for (const directory of directories?.data || []) {
    if (!directory.slug) continue;

    directorySitemaps.push({
      url: { loc: `${process.env.SSR_URL}/directory/${directory.slug}`, lastmod: directory.updated_at },
    });
  }

  const staticSitemaps: XmlElement[] = [
    { url: { loc: `${process.env.SSR_URL}/navigate/egg-freezing` } },
    { url: { loc: `${process.env.SSR_URL}/navigate/ivf` } },
    { url: { loc: `${process.env.SSR_URL}/navigate/menopause` } },
  ];

  return new NextResponse(
    toXML({
      _name: "urlset",
      _attrs: {
        xmlns: "http://www.sitemaps.org/schemas/sitemap/0.9",
      },
      _content: [...staticSitemaps, ...courseSitemaps, ...moduleSitemaps, ...doctorSitemaps, ...clinicSitemaps, ...directorySitemaps],
    }),
    {
      headers: { "Content-Type": "application/xml" },
    },
  );
}
