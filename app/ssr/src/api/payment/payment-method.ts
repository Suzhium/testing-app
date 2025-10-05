import { MutationConfigOptions, QueryConfigOptions, useMutationApi, useQueryApi } from "@/lib/api";
import { TCommonApiErrorResponse, TCommonApiResponse } from "@/types/common";
import { TLearnPaymentMethod } from "@/types/learn";

import { baseServicePaths } from "..";

const { service, path: basePath } = baseServicePaths.paymentMethod;

type TApiPaymentConfig<T, K> = { country?: string; opts?: QueryConfigOptions<T, K> };
type TApiPaymentMethodList<T, K> = { opts?: QueryConfigOptions<T, K> };
type TApiPaymentMethodIntentResponse = { client_secret: string; setup_intent_id: string };
type TApiPaymentMethodIntent<T, K, D> = { opts?: MutationConfigOptions<T, K, D> };

export const useApiGetPaymentConfig = <T = TCommonApiResponse<{ publishable_key: string }>, K = TCommonApiErrorResponse>({
  country,
  opts,
}: TApiPaymentConfig<T, K>) => {
  return useQueryApi<T, K>({
    service,
    path: `${basePath}/config`,
    axiosConfig: {
      params: {
        country,
      },
    },
    queryKey: ["paymentConfig", country],
    queryConfig: opts,
  });
};

export const useApiGetPaymentMethodList = <T = TCommonApiResponse<{ payment_methods: Array<TLearnPaymentMethod> }>, K = TCommonApiErrorResponse>({
  opts,
}: TApiPaymentMethodList<T, K>) => {
  return useQueryApi<T, K>({
    service,
    path: `${basePath}/payment-method`,
    queryKey: ["paymentMethod"],
    queryConfig: opts,
  });
};

export const useApiMutatePaymentMethodIntent = <T = TCommonApiResponse<TApiPaymentMethodIntentResponse>, K = TCommonApiErrorResponse, D = {}>({
  opts,
}: TApiPaymentMethodIntent<T, K, D>) => {
  return useMutationApi<T, K, D>({
    service,
    path: `${basePath}/payment-method`,
    axiosConfig: { method: "POST" }, // Required
    mutationConfig: {
      throwOnError: false,
      ...opts,
    },
  });
};
