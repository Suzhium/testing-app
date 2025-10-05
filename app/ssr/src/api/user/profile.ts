import { MutationConfigOptions, QueryConfigOptions, useMutationApi, useQueryApi } from "@/lib/api";
import { TCommonApiErrorResponse, TCommonApiResponse } from "@/types/common";
import { TCountry, TUserProfile } from "@/types/user";
import { baseServicePaths } from "..";

const { service, path: basePath } = baseServicePaths.user;

type TApiUserProfile<T, K> = { country?: string; opts?: QueryConfigOptions<T, K> };
type TApiUserCountry<T, K> = { opts?: QueryConfigOptions<T, K> };

export const useApiGetUserProfile = <T = TCommonApiResponse<TUserProfile>, K = TCommonApiErrorResponse>({ country, opts }: TApiUserProfile<T, K>) => {
  return useQueryApi<T, K>({
    service,
    path: `${basePath}/profile`,
    queryKey: ["userProfile", country],
    queryConfig: opts,
  });
};

type TUserProfileData = {
  dob?: string | Date;
  first_name?: string;
  gender?: string;
  interests?: string[];
  last_name?: string;
  phone_country_code?: string;
  phone_number?: string;
  preferences?: {
    SELECTED_COUNTRY?: string;
    SELECTED_CURRENCY?: string;
    SELECTED_LANGUAGE?: string;
  };
};

export const useApiMutateUserProfile = <T = TCommonApiResponse<boolean>, K = TCommonApiErrorResponse, D = TUserProfileData>({
  opts,
}: {
  opts?: MutationConfigOptions<T, K, D>;
}) => {
  return useMutationApi<T, K, D>({
    service,
    path: `${basePath}/profile`,
    axiosConfig: { method: "PATCH" }, // Required
    mutationConfig: {
      throwOnError: false,
      ...opts,
    },
  });
};

export const useApiMutateUserLogout = <T = TCommonApiResponse<boolean>, K = TCommonApiErrorResponse, D = {}>({
  opts,
}: {
  opts?: MutationConfigOptions<T, K, D>;
}) => {
  return useMutationApi<T, K, D>({
    service,
    path: `${basePath}/logout`,
    axiosConfig: { method: "POST" }, // Required
    mutationConfig: {
      throwOnError: false,
      ...opts,
    },
  });
};

export const useApiGetCountryList = <T = TCommonApiResponse<Array<TCountry>>, K = TCommonApiErrorResponse>({ opts }: TApiUserCountry<T, K>) => {
  return useQueryApi<T, K>({
    service,
    path: `${basePath}/countries`,
    queryKey: ["countries"],
    queryConfig: opts,
  });
};
