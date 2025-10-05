import { QueryConfigOptions, TPagination, api, useQueryApi } from "@/lib/api";
import { TCommonApiErrorResponse, TCommonApiListResponse, TCommonApiResponse } from "@/types/common";
import { TDoctor } from "@/types/directories-doctors";
import { useInfiniteQuery } from "@tanstack/react-query";
import { baseServicePaths } from "..";

type TApiDoctorList = {
  pagination?: TPagination & {
    sortBy?: "id";
  };
  search?: string;
  location?: string;
  treatment?: string;
  language?: string;
  lang?: string;
  gender?: string;
};

const { service, path: basePath } = baseServicePaths.doctors;

const defaultLimit = Number.parseInt(process.env.NEXT_PUBLIC_PAGINATION_LIMIT || "10", 10); // Default to limit 10

export const useApiGetDoctorListInfinite = ({ pagination, search, location, treatment, language, lang, gender }: TApiDoctorList) => {
  const { sortBy, sortDirection } = pagination || {};
  const queryKey = ["doctors", "infinite_list", JSON.stringify({ sortBy, sortDirection, search, location, treatment, language, lang, gender })];

  return useInfiniteQuery<TCommonApiListResponse<TDoctor>, TCommonApiErrorResponse>({
    queryKey,
    queryFn: async ({ pageParam = { limit: defaultLimit, page: 1 } }) => {
      const { limit, page } = pageParam as { limit: number; page: number };

      const params = Object.fromEntries(
        Object.entries({ limit, page, order_by: sortBy, sort_by: sortDirection, search, location, treatment, language, lang, gender }).filter(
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

type TApiDoctorDetail<T, K> = {
  slug: TDoctor["slug"];
  opts?: QueryConfigOptions<T, K>;
};

export const useApiGetDoctorDetail = <T = TCommonApiResponse<TDoctor>, K = TCommonApiErrorResponse>({ slug, opts }: TApiDoctorDetail<T, K>) => {
  return useQueryApi<T, K>({
    service,
    path: `${basePath}/${slug}`,
    queryKey: ["doctors", "detail", slug],
    queryConfig: opts,
  });
};
