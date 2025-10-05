"use client";

import type { FC } from "react";

import { Icon } from "@/components/icon";
import Image from "@/components/image";
import BlockCost from "@/components/learn/block-cost";
import { Text } from "@/components/ui/text";
import { formatDuration } from "@/lib/number";
import { cn } from "@/lib/utils";
import { TLearnCourse } from "@/types/learn";

import BlockCourseStatus from "./block-course-status";

type CardCourseProps = {
  course: TLearnCourse;
  hasPaymentMethod: boolean;
};

const CardCourse: FC<CardCourseProps> = ({ course, hasPaymentMethod }) => {
  const coursePrice = course?.prices?.find((price) => price.currency.toLowerCase() === "sgd") ?? null;
  const noOfModules = course.number_of_modules;

  return (
    <div className={cn("bg-neutral-n200 p-5 rounded-xl flex flex-col justify-between gap-5 h-full select-none")}>
      <div>
        <Image src={course.images.header_image} className="w-full h-auto max-w-full rounded-xl" />
      </div>

      <div className="h-full space-y-3">
        <Text variant="h6">{course.name}</Text>

        {coursePrice && (
          <BlockCost
            accessCost={coursePrice?.price}
            accessCurrency={coursePrice?.currency}
            policy={{
              country: coursePrice.country,
              country_code: coursePrice.country_code,
              currency: coursePrice.currency,
              shipping_fee_cents: 0,
              free_shipping_threshold_cents: 0,
              show_decimal: coursePrice.show_decimal,
              thousand_separator: coursePrice.thousand_separator,
              appointment_price_cents: 0,
              non_cents: coursePrice.non_cents,
            }}
            accessDuration={12}
          />
        )}

        <div className="flex flex-row items-center gap-3 mb-4">
          <div className="flex flex-row items-center gap-1">
            <Icon weight="light" size="sm">
              book_2
            </Icon>

            <Text variant="body2">
              {noOfModules} Module{noOfModules > 1 ? "s" : ""}
            </Text>
          </div>

          <div className="flex flex-row items-center gap-1">
            <Icon weight="light" size="sm">
              schedule
            </Icon>

            <Text variant="body2">{formatDuration(course.estimated_time || 0)}</Text>
          </div>
        </div>

        <Text variant="body">{course.description}</Text>
      </div>
      <div className="mt-3 space-y-4">
        <BlockCourseStatus course={course} coursePrice={coursePrice} hasPaymentMethod={hasPaymentMethod} />
      </div>
    </div>
  );
};

export default CardCourse;
