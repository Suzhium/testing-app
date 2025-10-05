import "server-only"; // This module is intended to be used in server-side code only

import { fetchInternalApi } from "@/lib/api-internal";
import { ApiService, TCommonApiListResponse, TCommonApiResponse } from "@/types/common";
import { TClinic, TClinicLegacyFilters } from "@/types/directories-clinics";

export const fetchClinicFilters = async (): Promise<TCommonApiResponse<TClinicLegacyFilters>> => {
  return fetchInternalApi<TCommonApiResponse<TClinicLegacyFilters>>({
    service: ApiService.Module,
    endpoint: "/v1/module/internal/clinic/filters",
  });
};

export const fetchClinicList = async (params: {
  limit?: number;
  page?: number;
  search?: string;
  order_by?: string;
  sort_by?: string;
  location?: string;
  treatment?: string;
  language?: string;
  gender?: string;
}): Promise<TCommonApiListResponse<TClinic>> => {
  const queryParams = Object.fromEntries(Object.entries(params).map(([key, value]) => [key, value?.toString() || ""]));
  const endpoint = `/v1/module/internal/clinic?${new URLSearchParams(queryParams).toString()}`;
  return fetchInternalApi<TCommonApiListResponse<TClinic>>({
    service: ApiService.Module,
    endpoint: endpoint,
  });
};

export const fetchClinicBySlug = async (slug: string): Promise<TCommonApiResponse<TClinic>> => {
  return fetchInternalApi<TCommonApiResponse<TClinic>>({
    service: ApiService.Module,
    endpoint: `/v1/module/internal/clinic/${slug}`,
  });
};
