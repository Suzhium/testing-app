import { MutationConfigOptions, QueryConfigOptions, TPagination, api, useMutationApi, useQueryApi } from "@/lib/api";
import { TCommonApiErrorResponse, TCommonApiListResponse, TCommonApiResponse } from "@/types/common";
import { TLearnCourseStatus, TLearnModule, TLearnModuleWithStatus } from "@/types/learn";
import { useInfiniteQuery } from "@tanstack/react-query";
import { baseServicePaths } from "..";

const { service, path: basePath } = baseServicePaths.modules;

type TApiModuleList<T, K> = {
  pagination?: TPagination & {
    sortBy?: "id";
  };
  courseIds?: string[];
  pillarIds?: string[];
  isFree?: boolean;
  status?: TLearnCourseStatus;
  opts?: QueryConfigOptions<T, K>;
};

type TApiModuleDetail<T, K> = {
  id: TLearnModule["id"];
  opts?: QueryConfigOptions<T, K>;
};

export const useApiGetModuleList = <T = TCommonApiListResponse<TLearnModuleWithStatus>, K = TCommonApiErrorResponse>({
  pagination,
  courseIds,
  pillarIds,
  isFree,
  status,
  opts,
}: TApiModuleList<T, K>) => {
  const { limit = process.env.NEXT_PUBLIC_PAGINATION_LIMIT, page = 1, sortBy, sortDirection } = pagination || {};

  return useQueryApi<T, K>({
    service,
    path: `${basePath}/new/list`,
    queryKey: [
      "modules",
      "list",
      status || "",
      pillarIds ? pillarIds.join(",") : "",
      courseIds ? courseIds.join(",") : "",
      limit || "",
      page || "",
      sortBy || "",
      sortDirection || "",
    ],
    axiosConfig: {
      params: {
        limit,
        page,
        order_by: sortBy,
        sort_by: sortDirection,
        course_ids: courseIds,
        pillar_ids: pillarIds ? pillarIds.join(",") : undefined,
        is_free: isFree,
        status,
      },
    },
    queryConfig: opts,
  });
};

export const useApiGetModuleDetail = <T = TCommonApiResponse<TLearnModule>, K = TCommonApiErrorResponse>({ id, opts }: TApiModuleDetail<T, K>) => {
  return useQueryApi<T, K>({
    service,
    path: `${basePath}/${id}`,
    queryKey: ["modules", "detail", id],
    queryConfig: opts,
  });
};

const defaultLimit = 24;
export const useApiGetModuleListInfinite = <T = TCommonApiListResponse<TLearnModuleWithStatus>, K = TCommonApiErrorResponse>({
  pagination,
  courseIds,
  pillarIds,
  isFree,
  status,
}: TApiModuleList<T, K>) => {
  const { sortBy, sortDirection } = pagination || {};

  return useInfiniteQuery<T, K>({
    queryKey: [
      "modules",
      "infinite_list",
      status || "",
      pillarIds ? pillarIds.join(",") : "",
      courseIds ? courseIds.join(",") : "",
      sortBy || "",
      sortDirection || "",
    ],
    queryFn: async ({ pageParam = { limit: defaultLimit, page: 1 } }) => {
      const { limit, page } = pageParam as { limit: number; page: number };

      return await api(service, `${basePath}/new/list`, {
        params: {
          limit,
          page,
          order_by: sortBy,
          sort_by: sortDirection,
          course_ids: courseIds,
          pillar_ids: pillarIds ? pillarIds.join(",") : undefined,
          is_free: isFree,
          status,
        },
      });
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

export type TModuleProgressData = {
  course_id?: string;
  module_id: string;
  chapter_id: string;
  page_id: string;
  type: "RT";
};

type TApiModuleProgress<T, K, D> = {
  opts?: MutationConfigOptions<T, K, D>;
};

export const useApiMutateModuleProgress = <T = TCommonApiResponse<boolean>, K = TCommonApiErrorResponse, D = TModuleProgressData>({
  opts,
}: TApiModuleProgress<T, K, D>) => {
  return useMutationApi<T, K, D>({
    service,
    path: `${basePath}/progress`,
    axiosConfig: { method: "POST" }, // Required
    mutationConfig: {
      throwOnError: false,
      ...opts,
    },
  });
};

export const useApiMutateCourseModuleChapterCompleted = <
  T = TCommonApiResponse<boolean>,
  K = TCommonApiErrorResponse,
  D = TModuleProgressData & {
    is_chapter_complete: boolean;
    is_module_complete?: boolean;
    is_course_complete?: boolean;
  },
>({
  opts,
}: TApiModuleProgress<T, K, D>) => {
  return useMutationApi<T, K, D>({
    service,
    path: `${basePath}/progress`,
    axiosConfig: { method: "POST" }, // Required
    mutationConfig: {
      throwOnError: false,
      ...opts,
    },
  });
};
