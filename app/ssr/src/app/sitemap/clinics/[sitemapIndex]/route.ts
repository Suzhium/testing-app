import { XmlElement, toXML } from "jstoxml";
import { NextResponse } from "next/server";

import { fetchClinicList } from "@/api/ssr/directories/clinics";
import { kebabCase } from "lodash-es";

export async function GET(request: Request) {
  const url = new URL(request.url);

  const pathname = url.pathname;
  const pathSegments = pathname.split("/");
  const sitemap = pathSegments[pathSegments.length - 1];
  const page = sitemap.split("-")[1].replace(".xml", "");

  // Get total pages of courses and clinics
  const clinics = await fetchClinicList({ limit: 50, page: Number(page) });

  if (clinics.data.length === 0) return NextResponse.redirect(`${process.env.SSR_URL}/404`);

  const clinicSitemaps: XmlElement[] = [];
  for (const clinic of clinics?.data || []) {
    if (!clinic.slug) continue;

    const country = kebabCase(clinic.location?.country || "country");
    const city = kebabCase(clinic.location?.city || "city");

    clinicSitemaps.push({
      url: { loc: `${process.env.SSR_URL}/clinics/${country}/${city}/${clinic.slug}`, lastmod: clinic.updated_at },
    });
  }

  return new NextResponse(
    toXML({
      _name: "urlset",
      _attrs: {
        xmlns: "http://www.sitemaps.org/schemas/sitemap/0.9",
      },
      _content: clinicSitemaps,
    }),
    { headers: { "Content-Type": "application/xml" } },
  );
}
