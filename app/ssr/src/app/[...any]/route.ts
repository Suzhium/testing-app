import { forwarder } from "@/lib/forwarder";

// Handle all HTTP methods
export async function GET(request: Request) {
  return forwardRequest(request);
}

export async function POST(request: Request) {
  return forwardRequest(request);
}

export async function PUT(request: Request) {
  return forwardRequest(request);
}

export async function DELETE(request: Request) {
  return forwardRequest(request);
}

export async function PATCH(request: Request) {
  return forwardRequest(request);
}

export async function OPTIONS(request: Request) {
  return forwardRequest(request);
}

async function forwardRequest(request: Request) {
  const url = new URL(request.url);

  // ↓ no typo here. Base URL and path aren't delimited by
  const forwardUrl = `${process.env.CSR_URL}${url.pathname}${url.search}`;

  return forwarder(forwardUrl, request);
}
