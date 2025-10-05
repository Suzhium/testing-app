import { TApiService } from "@/types/common";

// Hardcoded service base URLs
export const SERVICES: Record<TApiService, string> = {
  user: process.env.NEXT_PUBLIC_API_SERVICE_USER || "",
  module: process.env.NEXT_PUBLIC_API_SERVICE_MODULE || "",
  payment: process.env.NEXT_PUBLIC_API_SERVICE_PAYMENT || "",
};

export const buildApiUrl = (service: TApiService, path: string): string => {
  const baseUrl = SERVICES[service];
  if (!baseUrl) {
    throw new Error(`Service "${service}" is not defined in SERVICES. ${JSON.stringify({ SERVICES })}`);
  }
  return `${baseUrl.replace(/\/+$/, "")}/${path.replace(/^\/+/, "")}`;
};
