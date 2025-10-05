import { ReactNode, createContext, useContext, useState } from "react";

import { IShopPolicy } from "@/atoms";
import { TLearnCourse, TLearnCoursePrice } from "@/types/learn";

interface CourseDetailContextProps {
  course: TLearnCourse | null;
  setCourse: (course: TLearnCourse) => void;
  coursePrice: TLearnCoursePrice | null;
  coursePricePolicy: IShopPolicy | null;
}

const CourseDetailContext = createContext<CourseDetailContextProps | undefined>(undefined);

export const CourseDetailProvider = ({ children, initialData = null }: { children: ReactNode; initialData?: TLearnCourse | null }) => {
  const [course, setCourse] = useState<TLearnCourse | null>(initialData);

  const coursePrice = course?.prices?.find((price) => price.currency.toLowerCase() === "sgd") ?? null;

  const coursePricePolicy = coursePrice
    ? {
        country: coursePrice.country,
        country_code: coursePrice.country_code,
        currency: coursePrice.currency,
        shipping_fee_cents: 0,
        free_shipping_threshold_cents: 0,
        show_decimal: coursePrice.show_decimal,
        thousand_separator: coursePrice.thousand_separator,
        appointment_price_cents: 0,
        non_cents: coursePrice.non_cents,
      }
    : null;

  return <CourseDetailContext.Provider value={{ course, setCourse, coursePrice, coursePricePolicy }}>{children}</CourseDetailContext.Provider>;
};

export const useCourseDetail = (): CourseDetailContextProps => {
  const context = useContext(CourseDetailContext);

  if (!context) throw new Error("useCourseDetail must be used within an CourseDetailProvider");

  return context;
};
