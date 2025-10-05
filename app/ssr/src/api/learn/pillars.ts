import { QueryConfigOptions, TPagination, useQueryApi } from "@/lib/api";
import { TCommonApiErrorResponse, TCommonApiListResponse } from "@/types/common";
import { TLearnPillar, TLearnPillarStatus } from "@/types/learn";
import { baseServicePaths } from "..";

const { service, path: basePath } = baseServicePaths.pillars;

type TApiPillarList<T, K> = {
  pagination?: TPagination & { sortBy?: "id" };
  status: TLearnPillarStatus;
  opts?: QueryConfigOptions<T, K>;
};

export const useApiGetPillarList = <T = TCommonApiListResponse<TLearnPillar>, K = TCommonApiErrorResponse>({
  pagination,
  opts,
}: TApiPillarList<T, K>) => {
  const { limit = process.env.NEXT_PUBLIC_PAGINATION_LIMIT, page = 1, sortBy, sortDirection } = pagination || {};

  return useQueryApi<T, K>({
    service,
    path: `${basePath}/list`,
    queryKey: ["pillars", "list", limit || "", page || "", sortBy || "", sortDirection || ""],
    axiosConfig: { params: { limit, page, order_by: sortBy, sort_by: sortDirection } },
    queryConfig: opts,
  });
};
