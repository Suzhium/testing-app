import { QueryConfigOptions, TPagination, api, useQueryApi } from "@/lib/api";
import { TCommonApiErrorResponse, TCommonApiListResponse, TCommonApiResponse } from "@/types/common";
import { TClinic } from "@/types/directories-clinics";
import { useInfiniteQuery } from "@tanstack/react-query";
import { baseServicePaths } from "..";

type TApiClinicList = {
  pagination?: TPagination & {
    sortBy?: "id";
  };
  search?: string;
  location?: string;
  treatment?: string;
  language?: string;
  lang?: string;
};

const { service, path: basePath } = baseServicePaths.clinics;

const defaultLimit = Number.parseInt(process.env.NEXT_PUBLIC_PAGINATION_LIMIT || "10", 10); // Default to limit 10

export const useApiGetClinicListInfinite = ({ pagination, search, location, treatment, language, lang }: TApiClinicList) => {
  const { sortBy, sortDirection } = pagination || {};
  const queryKey = ["clinics", "infinite_list", JSON.stringify({ sortBy, sortDirection, search, location, treatment, language, lang })];

  return useInfiniteQuery<TCommonApiListResponse<TClinic>, TCommonApiErrorResponse>({
    queryKey,
    queryFn: async ({ pageParam = { limit: defaultLimit, page: 1 } }) => {
      const { limit, page } = pageParam as { limit: number; page: number };

      const params = Object.fromEntries(
        Object.entries({ limit, page, order_by: sortBy, sort_by: sortDirection, search, location, treatment, language, lang }).filter(
          ([_, value]) => value !== undefined && value !== "",
        ),
      );

      return await api(service, basePath, { params });
    },
    initialPageParam: { limit: defaultLimit, page: 1 },
    getNextPageParam: (lastPage, allPages) => {
      const lastPageData = lastPage as { page: number; total_page: number };
      if (lastPageData.page >= lastPageData.total_page) return undefined;

      const nextPage = allPages.length + 1;
      return { limit: defaultLimit, page: nextPage };
    },
  });
};

type TApiClinicDetail<T, K> = {
  slug: TClinic["slug"];
  opts?: QueryConfigOptions<T, K>;
};

export const useApiGetClinicDetail = <T = TCommonApiResponse<TClinic>, K = TCommonApiErrorResponse>({ slug, opts }: TApiClinicDetail<T, K>) => {
  return useQueryApi<T, K>({
    service,
    path: `${basePath}/${slug}`,
    queryKey: ["clinics", "detail", slug],
    queryConfig: opts,
  });
};
