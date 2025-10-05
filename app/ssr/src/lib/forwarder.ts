import { gunzipSync } from "zlib";
import { NextResponse } from "next/server";

export const forwarder = async <T = unknown>(url: string, request: Request): Promise<NextResponse<T>> => {
  try {
    const filteredHeaders = new Headers();
    for (const [key, value] of request.headers.entries()) {
      // Skip cookies or other large headers that might cause issues
      if (key.toLowerCase() !== "cookie") {
        filteredHeaders.set(key, value);
      }
    }

    const userAgent = request.headers.get("user-agent") ?? "";
    const isMobile = /Mobile|Android|iPhone|iPad|iPod/i.test(userAgent);
    const isSafari = /Safari/i.test(userAgent) && !/Chrome/i.test(userAgent);

    if (isMobile || isSafari) {
      // This forces the server to return uncompressed content, which
      // should avoid Safari's gzip mismatch issues on production.
      filteredHeaders.set("accept-encoding", "identity");
    }

    const response = await fetch(url, {
      method: request.method,
      headers: filteredHeaders,
      body: ["GET", "HEAD", "OPTIONS"].includes(request.method) ? undefined : await request.clone().text(),
    });

    const clientIp = request.headers.get("x-forwarded-for") ?? request.headers.get("x-real-ip") ?? "unknown";

    // NOTE: This is a workaround for the gzip issue on mobile devices or Safari browser.
    // The error happened when the response was gzipped and the client was real mobile device.
    const modifiedHeaders = new Headers(response.headers);
    modifiedHeaders.set("x-origin-ip", clientIp);
    modifiedHeaders.set("x-forwarded-for", clientIp);
    modifiedHeaders.set("x-real-ip", clientIp);
    modifiedHeaders.set("Cache-Control", "no-store, must-revalidate");
    modifiedHeaders.set("Pragma", "no-cache");
    modifiedHeaders.set("Expires", "0");

    if (isMobile || isSafari) {
      modifiedHeaders.delete("content-encoding");
      modifiedHeaders.delete("Cache-Control");
      modifiedHeaders.delete("Pragma");
      modifiedHeaders.delete("Expires");
      modifiedHeaders.delete("link");
    }

    const contentEncoding = response.headers.get("content-encoding")?.toLowerCase() ?? "";

    if (contentEncoding === "gzip") {
      const compressed = await response.arrayBuffer();
      const decompressed = gunzipSync(Buffer.from(compressed));

      // Strip content-encoding before sending to client
      modifiedHeaders.delete("content-encoding");

      return new NextResponse(decompressed, {
        status: response.status,
        statusText: response.statusText,
        headers: modifiedHeaders,
      });
    }

    return new NextResponse(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers: modifiedHeaders,
    });
    // biome-ignore lint:
  } catch (error: any) {
    console.error("error", error);

    return NextResponse.redirect("/404") as NextResponse<T>;
  }
};
