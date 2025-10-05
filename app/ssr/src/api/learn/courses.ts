import { QueryConfigOptions, TPagination, useQueryApi } from "@/lib/api";
import { TCommonApiErrorResponse, TCommonApiListResponse, TCommonApiResponse } from "@/types/common";
import { TLearnCourse, TLearnCourseStatus } from "@/types/learn";
import { baseServicePaths } from "..";

const { service, path: basePath } = baseServicePaths.courses;

type TApiCourseList<T, K> = {
  pagination?: TPagination & { sortBy?: "id" };
  status?: TLearnCourseStatus;
  opts?: QueryConfigOptions<T, K>;
};

type TApiCourseDetail<T, K> = {
  id: TLearnCourse["id"];
  opts?: QueryConfigOptions<T, K>;
};

export const useApiGetCourseList = <T = TCommonApiListResponse<TLearnCourse>, K = TCommonApiErrorResponse>({
  pagination,
  status,
  opts,
}: TApiCourseList<T, K>) => {
  const { limit = process.env.NEXT_PUBLIC_PAGINATION_LIMIT, page = 1, sortBy, sortDirection } = pagination || {};

  return useQueryApi<T, K>({
    service,
    path: `${basePath}/list`,
    queryKey: ["courses", "list", { page, limit, sortBy, sortDirection, status }],
    axiosConfig: { params: { limit, page, order_by: sortBy, sort_by: sortDirection, status } },
    queryConfig: opts,
  });
};

export const useApiGetCourseDetail = <T = TCommonApiResponse<TLearnCourse>, K = TCommonApiErrorResponse>({ id, opts }: TApiCourseDetail<T, K>) => {
  return useQueryApi<T, K>({
    service,
    path: `${basePath}/${id}`,
    queryKey: ["courses", "detail", { id }],
    queryConfig: opts,
  });
};
