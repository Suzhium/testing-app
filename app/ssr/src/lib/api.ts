import { ITokenAtom } from "@/atoms";
import { TApiService } from "@/types/common";
import { QueryFunction, UseInfiniteQueryOptions, UseMutationOptions, UseQueryOptions, useMutation, useQuery } from "@tanstack/react-query";
import axios, { AxiosRequestConfig, AxiosError } from "axios";
import { buildApiUrl } from "./api-common";
import { refreshToken } from "./api-fetch";
import {
  CustomError,
  ForbiddenError,
  InternalServerError,
  NotFoundError,
  RateLimitError,
  ServiceUnavailableError,
  UnauthorizedError,
} from "./custom-error";
import { getStorage } from "./jotai";

export type QueryConfigOptions<TData = unknown, TError = unknown> = Omit<UseQueryOptions<TData, TError>, "queryKey" | "queryFn">;

export type MutationConfigOptions<TData = unknown, TError = unknown, TVariables = void> = Omit<
  UseMutationOptions<TData, TError, TVariables>,
  "mutationFn"
>;

export type InfiniteQueryConfigOptions<TData = unknown, TError = unknown> = Omit<UseInfiniteQueryOptions<TData, TError>, "queryKey" | "queryFn">;

// Types for useQueryApi parameters
type UseQueryApiParams<TData, TError> = {
  service: TApiService; // The service to use
  path: string; // The API path
  axiosConfig?: AxiosRequestConfig; // Additional options for the Axios request
  queryKey: readonly unknown[]; // Key for caching the response
  queryFn?: QueryFunction<TData>; // Optional custom query function
  queryConfig?: QueryConfigOptions<TData, TError>; // Additional options for the query
};

// Types for useMutationApi parameters
type UseMutationApiParams<TData, TError, TVariables> = {
  service: TApiService; // The service to use
  path: string; // The API path
  axiosConfig?: AxiosRequestConfig; // Additional options for the Axios request
  mutationConfig?: MutationConfigOptions<TData, TError, TVariables>; // Additional options for the mutation
};

export type TPagination = {
  limit?: number;
  page?: number;
  sortBy?: string;
  sortDirection?: "asc" | "desc";
};

type HandleCommonErrorsProps = {
  status: number;
  path: string;
  // biome-ignore lint/suspicious/noExplicitAny: <explanation>
  error: any;
};

// Reusable Axios API function with default headers and error handling
export const api = async <T>(service: TApiService, path: string, axiosConfig?: AxiosRequestConfig): Promise<T> => {
  const makeRequest = async (token: ITokenAtom) => {
    const url = buildApiUrl(service, path);

    return axios({
      url,
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${token.accessToken}`,
        ...Object.fromEntries(Object.entries(axiosConfig?.headers || {}).filter(([key]) => key !== "Accept" && key !== "Content-Type")),
      },
      ...axiosConfig,
    });
  };

  try {
    // Atom for access token can't wait until the whole atom is loaded. Thus
    // we need to use getStorage to get the value of the atom directly from the
    // local storage.
    const token = getStorage<ITokenAtom>("token", {}, "cookie");

    const response = await makeRequest(token);
    return response.data;
    // biome-ignore lint/suspicious/noExplicitAny: <explanation>
  } catch (error: any) {
    if (axios.isAxiosError(error) && error instanceof AxiosError && error.response?.status === 401) {
      try {
        await refreshToken();

        // Atom for access token can't wait until the whole atom is loaded. Thus
        // we need to use getStorage to get the value of the atom directly from the
        // local storage.
        const token = getStorage<ITokenAtom>("token", {}, "cookie");

        const retryResponse = await makeRequest(token);
        return retryResponse.data;
      } catch {
        throw new Error("Failed to refresh token");
      }
    }

    if (error instanceof CustomError) throw error;

    // Throw Error
    handleCommonErrors({ status: error?.response?.status, path, error });

    return {} as T;
  }
};

// Wrapper function for React Query's useQuery
export function useQueryApi<TData = unknown, TError = AxiosError>({
  service,
  path,
  axiosConfig,
  queryKey,
  queryFn,
  queryConfig,
}: UseQueryApiParams<TData, TError>) {
  const defaultQueryFn: QueryFunction<TData> = () => api<TData>(service, path, axiosConfig);

  return useQuery<TData, TError>({
    queryKey,
    queryFn: queryFn || defaultQueryFn,
    throwOnError: false,
    ...queryConfig,
  });
}

// Wrapper function for React Query's useMutation
export function useMutationApi<TData = unknown, TError = AxiosError, TVariables = unknown>({
  service,
  path,
  axiosConfig,
  mutationConfig,
}: UseMutationApiParams<TData, TError, TVariables>) {
  const mutationFn = async (variables: TVariables) => {
    const response = await api<TData>(service, path, { ...axiosConfig, data: variables });
    return response;
  };

  return useMutation<TData, TError, TVariables>({ mutationFn, ...mutationConfig });
}

const handleCommonErrors = (props: HandleCommonErrorsProps) => {
  switch (props.status) {
    case 400:
    case 500:
      throw new InternalServerError(props.path, props.error);

    case 401:
      throw new UnauthorizedError(props.path, props.error);

    case 403:
      throw new ForbiddenError(props.path, props.error);

    case 404:
      throw new NotFoundError(props.path, props.error);

    case 429:
      throw new RateLimitError(props.path, props.error);

    case 503:
      throw new ServiceUnavailableError(props.path, props.error);

    default:
      throw props.error;
  }
};
