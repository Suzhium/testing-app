"use client";

import type { FC } from "react";

import { DEFAULT_LEARN_COURSE_SUBSCRIPTION_CURRENCY } from "@/atoms";
import { Text } from "@/components/ui/text";
import { useCourseDetail } from "@/hooks/use-course-detail";
import { formatMoneyCurrency } from "@/lib/number";

import ButtonCourseStart from "./button-course-start";

type SectionGetAccessProps = {};

const SectionGetAccess: FC<SectionGetAccessProps> = () => {
  const { course, coursePrice, coursePricePolicy } = useCourseDetail();
  if (!course) return null;

  if (!(course.metadata.additional_title && course.metadata.additional_description)) {
    return null;
  }

  return (
    <section className="block w-full max-w-7xl mx-auto px-4 desktop:px-19 py-[60px] bg-neutral-n0">
      <div className="flex flex-col items-stretch gap-6 desktop:items-center">
        <div className="space-y-3 text-left desktop:text-center">
          <div className="max-w-[818px] mx-auto">
            <Text variant="h3">{course.metadata.additional_title}</Text>
          </div>
          <div className="mx-0 desktop:max-w-[585px] desktop:mx-auto">
            <Text variant="body">{course.metadata.additional_description}</Text>
          </div>
        </div>

        <div className="flex flex-row items-center gap-2">
          <Text variant="h6">
            {formatMoneyCurrency(coursePrice?.price || 0, coursePrice?.currency || DEFAULT_LEARN_COURSE_SUBSCRIPTION_CURRENCY, coursePricePolicy)}
          </Text>
          <Text as="span" variant="body" className="hidden desktop:inline-block">
            for 12-month access
          </Text>
        </div>

        <div className="hidden desktop:block">
          <ButtonCourseStart />
        </div>
      </div>
    </section>
  );
};

export default SectionGetAccess;
