import { MutationConfigOptions, useMutationApi } from "@/lib/api";
import { TCommonApiErrorResponse, TCommonApiResponse } from "@/types/common";
import { TCurrency } from "@/types/locale";
import { baseServicePaths } from "..";

const { service, path: basePath } = baseServicePaths.coupons;

type TPaymentCouponCourseResponse = {
  coupon_id: string;
  currency: TCurrency;
  is_valid: boolean;
  type: "percent_off" | "amount_off";
  percent_off?: number; // Optional if type is "amount_off"
  amount_off?: number; // Optional if type is "percent_off"
};

type TPaymentCouponCourseData = {
  coupon_id: string;
  currency: TCurrency;
};

type TApiValidateCouponCourse<T, K, D> = {
  opts?: MutationConfigOptions<T, K, D>;
};

export const useApiMutateValidateCouponCourse = <
  T = TCommonApiResponse<TPaymentCouponCourseResponse>,
  K = TCommonApiErrorResponse,
  D = TPaymentCouponCourseData,
>({
  opts,
}: TApiValidateCouponCourse<T, K, D>) => {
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
