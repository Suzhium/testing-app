"use client";

import Link from "next/link";
import { forwardRef } from "react";
import { InView } from "react-intersection-observer";

import { DEFAULT_LEARN_COURSE_SUBSCRIPTION_CURRENCY } from "@/atoms";
import { Icon } from "@/components/icon";
import Image from "@/components/image";
import BadgeStatus from "@/components/learn/badge-status";
import BlockCost from "@/components/learn/block-cost";
import BlockPercentage from "@/components/learn/block-percentage";
import BlockStats from "@/components/learn/block-stats";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { useCourseDetail } from "@/hooks/use-course-detail";

import { useRouter } from "next/navigation";
import ButtonCourseStart from "./button-course-start";

type SectionHeroProps = {
  onTitleViewChange?: (inView: boolean) => void;
  onCtaViewChange?: (inView: boolean) => void;
};

const SectionHero = forwardRef<HTMLDivElement, SectionHeroProps>(({ onTitleViewChange, onCtaViewChange }, ref) => {
  const router = useRouter();

  const { course, coursePrice } = useCourseDetail();
  if (!course) return null;

  const showProgressAndStatus = course?.progress !== undefined && ["ACTIVE", "CANCELLED"].includes(course.subscription_status);

  return (
    <div className="w-full mx-auto max-w-7xl">
      <section className="flex flex-col-reverse desktop:grid desktop:grid-cols-2">
        <div className="px-4 pt-6 pb-10 desktop:px-[76px] desktop:pt-10 desktop:pb-8 flex items-start">
          <div className="space-y-1">
            <Button
              variant="icon"
              size="icon_default"
              className="hidden desktop:flex"
              onClick={() => {
                if (typeof window !== "undefined") {
                  if (window.history.length > 1) {
                    router.back(); // Navigate back to the previous page
                  } else {
                    router.push("/courses"); // Redirect to the fallback route (e.g., courses) if no history is available
                  }
                } else {
                  router.push("/courses"); // Fallback for server-side rendering
                }
              }}
            >
              <span className="!leading-[0]">
                <Icon size="xl">arrow_left_alt</Icon>
              </span>
            </Button>

            <div className="relative flex flex-col items-start gap-2">
              {showProgressAndStatus && (
                <div className="z-10">
                  <BadgeStatus status={course.progress_status} />
                </div>
              )}

              <InView as="div" onChange={onTitleViewChange}>
                <Text variant="h3">{course?.name}</Text>
              </InView>

              <BlockStats textVariant="body2" noOfModules={course.modules?.length || 0} duration={course.estimated_time || 0} />

              {showProgressAndStatus && course?.progress >= 0 && <BlockPercentage className="bg-neutral-n400" percentage={course.progress} />}

              {course?.description && <Text variant="body">{course?.description}</Text>}
            </div>

            {!["ACTIVE", "CANCELLED"].includes(course.subscription_status) && coursePrice && (
              <div className="mt-6">
                <BlockCost
                  accessCost={coursePrice?.price || 0}
                  accessCurrency={coursePrice?.currency || DEFAULT_LEARN_COURSE_SUBSCRIPTION_CURRENCY}
                  accessDuration={12}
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
                />
              </div>
            )}

            <InView as="div" onChange={onCtaViewChange} rootMargin="-64px 0px 0px 0px">
              <div className="mt-6" ref={ref}>
                <ButtonCourseStart />
              </div>
            </InView>
          </div>
        </div>

        <Image src={course?.images.header_image} className="min-h-[250px] desktop:min-h-[463px] max-w-full max-h-full rounded-none aspect-video">
          <div className="block desktop:hidden absolute top-0 left-0 m-4 z-20">
            <Button variant="icon" size="icon_lg">
              <Link href="/learn" className="!leading-[0]">
                <Icon size="2xl">arrow_left_alt</Icon>
              </Link>
            </Button>
          </div>
        </Image>
      </section>
    </div>
  );
});

SectionHero.displayName = "SectionHero";
export default SectionHero;
