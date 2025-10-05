import { AxiosError } from "axios";

export type TApiService = "user" | "module" | "payment";
export enum ApiService {
  User = "user",
  Module = "module",
  Payment = "payment",
}

export type TCommonApiResponse<T> = {
  data: T;
  code: number;
  message: string;
};

export type TCommonApiListResponse<T> = {
  data: Array<T>;
  code: number;
  message: string;
  page: number;
  limit: number;
  total: number;
  total_page: number;
};

export type TCommonApiErrorResponse = {
  apiPath: string;
  title: string;
  description: string;
  originalError?: AxiosError<{ error: string }>;
};
