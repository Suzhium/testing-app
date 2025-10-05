import { MutationConfigOptions, QueryConfigOptions, useMutationApi, useQueryApi } from "@/lib/api";
import { TCommonApiErrorResponse, TCommonApiResponse } from "@/types/common";

import { baseServicePaths } from "..";

const { service, path: basePath } = baseServicePaths.test;

export type TApiTestPaymentIntentPayload = {
  product_id: string;
  coupon_id: string;
  return_url?: string;
  email: string;
  name: string;
  phone_number: string;
  test_id: string;
};
type TApiTestPaymentIntentResponse = { client_secret: string; order_id: string; amount_cents: number; currency: string };
type TApiTestPaymentIntent<T, K, D> = { opts?: MutationConfigOptions<T, K, D> };

export const useApiMutateTestPaymentIntent = <
  T = TCommonApiResponse<TApiTestPaymentIntentResponse>,
  K = TCommonApiErrorResponse,
  D = TApiTestPaymentIntentPayload,
>({
  opts,
}: TApiTestPaymentIntent<T, K, D>) => {
  return useMutationApi<T, K, D>({
    service,
    path: `${basePath}/payment-intent`,
    axiosConfig: { method: "POST" }, // Required
    mutationConfig: {
      throwOnError: false,
      ...opts,
    },
  });
};

type TApiGetTemporaryTestOrder<T, K> = { id: string; opts?: QueryConfigOptions<T, K> };

type TCommonApiResponseTemporaryOrder = {
  id: string;
  amount_cents: number;
  original_amount_cents: number;
  discount_cents: number;
  currency: string;
  kind: string;
  status: string;
  total_quantity: number;
  checked_out_at: string;
  delivered_at: string;
  receive_by: string;
  delivery_estimation: string;
  latest_delivery_estimation: string;
  payment_method: string;
  country: string;
  last_4_digits: string;
  paid_at: string;
  sent_at: string;
  completed_at: string;
  cancelled_at: string;
  cancellation_reason: string;
  custom_detail: unknown;
  discounts: {
    id: string;
    amount_cents: number;
    name: string;
    code: string;
    kind: string;
  }[];
};

export const useApiGetTemporaryOrder = <T = TCommonApiResponse<TCommonApiResponseTemporaryOrder>, K = TCommonApiErrorResponse>({
  id,
  opts,
}: TApiGetTemporaryTestOrder<T, K>) => {
  return useQueryApi<T, K>({
    service,
    path: `${basePath}/${id}`,
    queryKey: ["paymentConfig", id],
    queryConfig: {
      enabled: Boolean(id),
      retry: false, // Don't retry on error
      throwOnError: false, // Don't throw errors
      ...opts,
    },
  });
};
