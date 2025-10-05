"use client";

import { FC } from "react";

import { useApiGetCourseList } from "@/api/learn/courses";
import CardCourse from "@/app/learn/components/card-course";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import { Text } from "@/components/ui/text";

import { AdaptiveContent } from "@/components/adaptive-content";
import CardCourseLoading from "./card-course-loading";

export type CarouselCoursesProps = {};

const moduleCarouselContentClassName = "items-stretch ml-0 mr-4 desktop:ml-13 desktop:mr-6";
const moduleCarouselItemClassName = "flex-none pl-4 w-4/5 desktop:pl-6 desktop:w-2/7";

const CarouselCourses: FC<CarouselCoursesProps> = () => {
  const { data, isFetching, isFetched, isError } = useApiGetCourseList({
    status: "PUBLISHED",
    // pagination: {
    //   page: 1,
    //   limit: 3,
    // },
  });

  if ((isFetched && data?.data.length === 0) || isError) {
    return null;
  }

  return (
    <>
      <section className="space-y-6">
        <AdaptiveContent
          desktop={
            <div className="space-y-4 px-4 pt-4 desktop:px-19">
              <div className="w-full desktop:w-[800px]">
                <Text variant="h3" className="text-primary-p500">
                  Clear, evidence-based courses to help you understand your body
                </Text>
                <Text variant="body">
                  Our expert-verified, easy-to-follow courses break down complex topics — with practical insights on conditions, treatment options,
                  costs, and next steps. <strong>Feel informed, confident, and ready to take control of your health.</strong>
                </Text>
              </div>
            </div>
          }
          mobile={
            <div className="space-y-4 px-4 pt-4 w-full">
              <Text variant="h3">
                <span className="text-primary-p500">Clear, evidence-based</span>
                <br />
                courses to help you understand your body.
              </Text>
              <div className="space-y-2">
                <Text variant="body">
                  Our expert-verified, easy-to-follow courses break down complex topics — with practical insights on conditions, treatment options,
                  costs, and next steps.
                </Text>
                <Text variant="body" className="font-semibold">
                  Feel informed, confident, and ready to take control of your health.
                </Text>
              </div>
            </div>
          }
        />

        <div>
          <Carousel opts={{ align: "start", dragFree: true }}>
            <CarouselContent className={moduleCarouselContentClassName}>
              {isFetching &&
                Array.from({ length: 3 }).map((_, idx) => (
                  // biome-ignore lint/suspicious/noArrayIndexKey: Just for loading state
                  <CarouselItem key={idx} className={moduleCarouselItemClassName}>
                    <CardCourseLoading />
                  </CarouselItem>
                ))}

              {isFetched &&
                data?.data.map((course, courseIndex) => (
                  <CarouselItem key={`${course.id}-${courseIndex}`} className={moduleCarouselItemClassName}>
                    <CardCourse course={course} />
                  </CarouselItem>
                ))}
            </CarouselContent>
          </Carousel>
        </div>
      </section>
    </>
  );
};

export default CarouselCourses;
