import { QueryConfigOptions, useQueryApi } from "@/lib/api";
import { TCommonApiErrorResponse, TCommonApiResponse } from "@/types/common";
import { TUserMembership } from "@/types/user";
import { baseServicePaths } from "..";

const { service, path: basePath } = baseServicePaths.user;

type TApiUserMembership<T, K> = { opts?: QueryConfigOptions<T, K> };

export const useApiGetUserMembership = <T = TCommonApiResponse<TUserMembership>, K = TCommonApiErrorResponse>({ opts }: TApiUserMembership<T, K>) => {
  return useQueryApi<T, K>({
    service,
    path: `${basePath}/membership`,
    queryKey: ["userMembership"],
    queryConfig: opts,
  });
};
