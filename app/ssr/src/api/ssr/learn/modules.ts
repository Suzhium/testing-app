import "server-only"; // This module is intended to be used in server-side code only

import { TCommonApiListResponse, TCommonApiResponse } from "@/types/common";
import { TLearnModule } from "@/types/learn";
import { notFound } from "next/navigation";

export const fetchModules = async (params: { limit: number; page: number }): Promise<TCommonApiListResponse<TLearnModule>> => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_SERVICE_MODULE}/v1/module/internal/module?limit=${params.limit}&page=${params.page}`, {
    headers: {
      "X-PROTECTED-API-KEY": process.env.PROTECTED_APIKEY ?? "",
    },
    method: "GET",
    cache: "no-store",
  });
  if (!res.ok) {
    return notFound();
  }
  return res.json();
};

export const fetchModuleDetail = async (idOrSlug: string): Promise<TCommonApiResponse<TLearnModule>> => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_SERVICE_MODULE}/v1/module/internal/module/${idOrSlug}`, {
    headers: {
      "X-PROTECTED-API-KEY": process.env.PROTECTED_APIKEY ?? "",
    },
    method: "GET",
    cache: "no-store",
  });
  if (!res.ok) {
    return notFound();
  }
  return res.json();
};
