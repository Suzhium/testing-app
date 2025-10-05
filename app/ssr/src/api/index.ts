import { TApiService } from "@/types/common";

type RecordKey =
  | "user"
  | "courses"
  | "modules"
  | "pillars"
  | "testimonials"
  | "doctors"
  | "clinics"
  | "coupons"
  | "courseSubscription"
  | "paymentMethod"
  | "shopPolicy"
  | "test"
  | "testCoupon";

type RecordValue = { service: TApiService; path: string };

export const baseServicePaths: Record<RecordKey, RecordValue> = {
  // User service
  user: { service: "user", path: "/v1/user" },

  // Module service
  courses: { service: "module", path: "/v1/module/course" },
  modules: { service: "module", path: "/v1/module" },
  pillars: { service: "module", path: "/v1/module/pillar" },
  testimonials: { service: "module", path: "/v1/module/testimonial" },
  doctors: { service: "module", path: "/v1/module/doctor" },
  clinics: { service: "module", path: "/v1/module/clinic" },

  // Payment service
  coupons: { service: "payment", path: "/v1/external/coupon/course" },
  courseSubscription: { service: "payment", path: "/v1/external/course" },
  test: { service: "payment", path: "/v1/external/test" },
  testCoupon: { service: "payment", path: "/v1/external/coupon/test" },
  paymentMethod: { service: "payment", path: "/v1/external" },
  shopPolicy: { service: "payment", path: "/v1/external/shop-policy" },
};
