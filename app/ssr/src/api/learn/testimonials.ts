import { QueryConfigOptions, TPagination, useQueryApi } from "@/lib/api";
import { TCommonApiErrorResponse, TCommonApiListResponse } from "@/types/common";
import { TLearnCourse, TLearnCourseTestimonial } from "@/types/learn";
import { baseServicePaths } from "..";

const { service, path: basePath } = baseServicePaths.testimonials;

type TApiTestimonialList<T, K> = {
  pagination?: TPagination & { sortBy?: "id" };
  courseId?: TLearnCourse["id"];
  opts?: QueryConfigOptions<T, K>;
};

export const useApiGetTestimonialList = <T = TCommonApiListResponse<TLearnCourseTestimonial>, K = TCommonApiErrorResponse>({
  pagination,
  courseId,
  opts,
}: TApiTestimonialList<T, K>) => {
  const { limit = process.env.NEXT_PUBLIC_PAGINATION_LIMIT, page = 1, sortBy, sortDirection } = pagination || {};

  return useQueryApi<T, K>({
    service,
    path: `${basePath}/list`,
    queryKey: ["testimonials", "list", courseId, limit || "", page || "", sortBy || "", sortDirection || ""],
    axiosConfig: { params: { course_id: courseId, limit, page, order_by: sortBy, sort_by: sortDirection } },
    queryConfig: opts,
  });
};
