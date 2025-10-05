import "server-only"; // This module is intended to be used in server-side code only

import { TCommonApiListResponse, TCommonApiResponse } from "@/types/common";
import { TLearnCourse } from "@/types/learn";
import { notFound } from "next/navigation";

export const fetchCourses = async (params: { limit: number; page: number }): Promise<TCommonApiListResponse<TLearnCourse>> => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_SERVICE_MODULE}/v1/module/internal/course?limit=${params.limit}&page=${params.page}`, {
    headers: {
      "X-PROTECTED-API-KEY": process.env.PROTECTED_APIKEY ?? "",
    },
    method: "GET",
    cache: "no-store",
  });
  if (!res.ok) {
    return notFound();
  }
  return res.json();
};

export const fetchCourseDetail = async (idOrSlug: string): Promise<TCommonApiResponse<TLearnCourse>> => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_SERVICE_MODULE}/v1/module/internal/course/${idOrSlug}`, {
    headers: {
      "X-PROTECTED-API-KEY": process.env.PROTECTED_APIKEY ?? "",
    },
    method: "GET",
    cache: "no-store",
  });
  if (!res.ok) {
    return notFound();
  }
  return res.json();
};
