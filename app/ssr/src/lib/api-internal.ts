import "server-only"; // This module is intended to be used in server-side code only

import { TApiService } from "@/types/common";
import { buildApiUrl } from "./api-common";

type TFetchApiParams = {
  service: TApiService;
  endpoint: string;
  options?: RequestInit;
};

export const fetchInternalApi = async <T>({ service, endpoint, options = {} }: TFetchApiParams): Promise<T> => {
  const url = buildApiUrl(service, endpoint);
  console.log("[API]", { url, options });

  const res = await fetch(url, {
    ...options,
    cache: "no-store",
    method: options.method || "GET",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      "X-PROTECTED-API-KEY": process.env.PROTECTED_APIKEY ?? "",
      ...options.headers,
    },
  });

  if (!res.ok) {
    if (process.env.NODE_ENV === "development") {
      console.error("[API] Error", { url, status: res.status, statusText: res.statusText });
    }
    throw new Error(`API request failed with status ${res.status}`);
  }

  return res.json();
};
