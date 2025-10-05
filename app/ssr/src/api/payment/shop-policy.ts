import { QueryConfigOptions, useQueryApi } from "@/lib/api";
import { TCommonApiErrorResponse, TCommonApiResponse } from "@/types/common";
import { TShopPolicy } from "@/types/shop";

import { baseServicePaths } from "..";

const { service, path: basePath } = baseServicePaths.shopPolicy;

type TApiShopPolicy<T, K> = { country?: string; opts?: QueryConfigOptions<T, K> };

export const useApiGetShopPolicy = <T = TCommonApiResponse<TShopPolicy>, K = TCommonApiErrorResponse>({ country, opts }: TApiShopPolicy<T, K>) => {
  return useQueryApi<T, K>({
    service,
    path: basePath,
    axiosConfig: {
      params: {
        country,
      },
    },
    queryKey: ["shopPolicy", country],
    queryConfig: opts,
  });
};
