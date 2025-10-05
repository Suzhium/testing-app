import { NextResponse } from "next/server";

export async function GET(_: Request) {
  if (process.env.ENVIRONMENT_NAME === "production") {
    const txt = [
      "User-agent: *",
      "Disallow: /login",
      "Disallow: /register",
      "Disallow: /care",
      "Disallow: /shop",
      `Sitemap: ${process.env.NEXT_PUBLIC_APP_URL}/sitemap.xml`,
    ];

    return new NextResponse(txt.join("\n"), { headers: { "Content-Type": "text/plain" } });
  }

  const txt = ["User-agent: *", "Disallow: /"];
  return new NextResponse(txt.join("\n"), {
    headers: { "Content-Type": "text/plain" },
  });
}
