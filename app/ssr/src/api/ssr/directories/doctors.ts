import "server-only"; // This module is intended to be used in server-side code only

import { fetchInternalApi } from "@/lib/api-internal";
import { ApiService, TCommonApiListResponse, TCommonApiResponse } from "@/types/common";
import { TDoctor, TDoctorLegacyFilters } from "@/types/directories-doctors";

export const fetchDoctorFilters = async (): Promise<TCommonApiResponse<TDoctorLegacyFilters>> => {
  return fetchInternalApi<TCommonApiResponse<TDoctorLegacyFilters>>({
    service: ApiService.Module,
    endpoint: "/v1/module/internal/doctor/filters",
  });
};

export const fetchDoctorList = async (params: {
  limit?: number;
  page?: number;
  search?: string;
  order_by?: string;
  sort_by?: string;
  location?: string;
  treatment?: string;
  language?: string;
  gender?: string;
}): Promise<TCommonApiListResponse<TDoctor>> => {
  const queryParams = Object.fromEntries(Object.entries(params).map(([key, value]) => [key, value?.toString() || ""]));
  const endpoint = `/v1/module/internal/doctor?${new URLSearchParams(queryParams).toString()}`;
  return fetchInternalApi<TCommonApiListResponse<TDoctor>>({
    service: ApiService.Module,
    endpoint: endpoint,
  });
};

export const fetchDoctorBySlug = async (slug: string): Promise<TCommonApiResponse<TDoctor>> => {
  return fetchInternalApi<TCommonApiResponse<TDoctor>>({
    service: ApiService.Module,
    endpoint: `/v1/module/internal/doctor/${slug}`,
  });
};
