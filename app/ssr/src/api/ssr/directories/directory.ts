// Directory here apply for SEO-related directories, aka. Programmatic SEO
import "server-only"; // This module is intended to be used in server-side code only

import { fetchInternalApi } from "@/lib/api-internal";
import { ApiService, TCommonApiListResponse, TCommonApiResponse } from "@/types/common";
import { TDirectory, TDirectoryListItem } from "@/types/directories-directory";

export const fetchDirectoryList = async (params: {
  limit?: number;
  page?: number;
}): Promise<TCommonApiListResponse<TDirectoryListItem>> => {
  const queryParams = Object.fromEntries(Object.entries(params).map(([key, value]) => [key, value?.toString() || ""]));
  const endpoint = `/v1/module/internal/seo-entity?${new URLSearchParams(queryParams).toString()}`;
  return fetchInternalApi<TCommonApiListResponse<TDirectoryListItem>>({
    service: ApiService.Module,
    endpoint: endpoint,
  });
};

export const fetchDirectoryBySlug = async (slug: string): Promise<TCommonApiResponse<TDirectory>> => {
  return fetchInternalApi<TCommonApiResponse<TDirectory>>({
    service: ApiService.Module,
    endpoint: `/v1/module/internal/seo-entity/${slug}`,
  });
};
