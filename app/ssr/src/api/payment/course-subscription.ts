import { MutationConfigOptions, useMutationApi } from "@/lib/api";
import { TCommonApiErrorResponse, TCommonApiResponse } from "@/types/common";
import { TLearnCourseSubscriptionPayload } from "@/types/learn";
import { baseServicePaths } from "..";

const { service, path: basePath } = baseServicePaths.courseSubscription;

type TApiSubscriptionPaymentIntentResponse = { client_secret: string; order_id: string; subscription_id: string };
type TApiSubscriptionPaymentIntent<T, K, D> = { opts?: MutationConfigOptions<T, K, D> };

export const useApiMutateSubscriptionPaymentIntent = <
  T = TCommonApiResponse<TApiSubscriptionPaymentIntentResponse>,
  K = TCommonApiErrorResponse,
  D = TLearnCourseSubscriptionPayload,
>({
  opts,
}: TApiSubscriptionPaymentIntent<T, K, D>) => {
  return useMutationApi<T, K, D>({
    service,
    path: basePath,
    axiosConfig: { method: "POST" }, // Required
    mutationConfig: {
      throwOnError: false,
      ...opts,
    },
  });
};

type TApiCancelCourseSubscriptionResponse = { subscription_id: string };
type TApiCancelCourseSubscription<T, K, D> = { subscriptionId: string; opts?: MutationConfigOptions<T, K, D> };

export const useApiMutateCancelCourseSubscription = <
  T = TCommonApiResponse<TApiCancelCourseSubscriptionResponse>,
  K = TCommonApiErrorResponse,
  D = { cancellation_reason: string },
>({
  subscriptionId,
  opts,
}: TApiCancelCourseSubscription<T, K, D>) => {
  return useMutationApi<T, K, D>({
    service,
    path: `${basePath}/${subscriptionId}/cancel`,
    axiosConfig: { method: "PUT" }, // Required
    mutationConfig: {
      throwOnError: false,
      ...opts,
    },
  });
};

type TApiReactivateCourseSubscriptionResponse = { subscription_id: string };
type TApiReactivateCourseSubscription<T, K, D> = { subscriptionId: string; opts?: MutationConfigOptions<T, K, D> };

export const useApiMutateReactivateCourseSubscription = <
  T = TCommonApiResponse<TApiReactivateCourseSubscriptionResponse>,
  K = TCommonApiErrorResponse,
  D = {},
>({
  subscriptionId,
  opts,
}: TApiReactivateCourseSubscription<T, K, D>) => {
  return useMutationApi<T, K, D>({
    service,
    path: `${basePath}/${subscriptionId}/resume`,
    axiosConfig: { method: "PUT" }, // Required
    mutationConfig: {
      throwOnError: false,
      ...opts,
    },
  });
};
