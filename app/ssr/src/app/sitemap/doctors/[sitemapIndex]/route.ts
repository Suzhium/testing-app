import { XmlElement, toXML } from "jstoxml";
import { NextResponse } from "next/server";

import { fetchDoctorList } from "@/api/ssr/directories/doctors";

export async function GET(request: Request) {
  const url = new URL(request.url);

  const pathname = url.pathname;
  const pathSegments = pathname.split("/");
  const sitemap = pathSegments[pathSegments.length - 1];
  const page = sitemap.split("-")[1].replace(".xml", "");

  // Get total pages of courses and doctors
  const doctors = await fetchDoctorList({ limit: 50, page: Number(page) });

  if (doctors.data.length === 0) return NextResponse.redirect(`${process.env.SSR_URL}/404`);

  const doctorSitemaps: XmlElement[] = [];
  for (const doctor of doctors?.data || []) {
    if (!doctor.slug) continue;

    doctorSitemaps.push({
      url: { loc: `${process.env.SSR_URL}/doctors/${doctor.slug}`, lastmod: doctor.updated_at },
    });
  }

  return new NextResponse(
    toXML({
      _name: "urlset",
      _attrs: {
        xmlns: "http://www.sitemaps.org/schemas/sitemap/0.9",
      },
      _content: doctorSitemaps,
    }),
    { headers: { "Content-Type": "application/xml" } },
  );
}
