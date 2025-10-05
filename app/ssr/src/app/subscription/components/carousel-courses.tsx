"use client";

import type { FC } from "react";

import { useApiGetCourseList } from "@/api/learn/courses";
import { useApiGetPaymentMethodList } from "@/api/payment/payment-method";
import ShowIf from "@/components/show-if";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";

import CardCourse from "./card-course";
import CardCourseLoading from "./card-course-loading";

export type CarouselCoursesProps = {};

const moduleCarouselContentClassName = "items-stretch ml-0 mr-4 desktop:ml-13 desktop:mr-6";
const moduleCarouselItemClassName = "flex-none pl-4 w-4/5 desktop:pl-6 desktop:w-2/7";

const CarouselCourses: FC<CarouselCoursesProps> = () => {
  const { data, isFetching, isFetched } = useApiGetCourseList({});
  const { data: paymentMethodList, isFetching: isPaymentMethodListFetching, isFetched: isPaymentMethodListFetched } = useApiGetPaymentMethodList({});

  const HAS_PAYMENT_METHOD = (paymentMethodList?.data.payment_methods.length ?? 0) > 0;

  return (
    <Carousel opts={{ dragFree: true }}>
      <CarouselContent className={moduleCarouselContentClassName}>
        <ShowIf condition={isFetching || isPaymentMethodListFetching}>
          {Array.from({ length: 3 }).map((_, idx) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: Just for loading state
            <CarouselItem key={idx} className={moduleCarouselItemClassName}>
              <CardCourseLoading />
            </CarouselItem>
          ))}
        </ShowIf>

        <ShowIf condition={isFetched && isPaymentMethodListFetched}>
          {data?.data.map((course, courseIndex) => (
            <CarouselItem key={`${course.id}-${courseIndex}`} className={moduleCarouselItemClassName}>
              <CardCourse course={course} hasPaymentMethod={HAS_PAYMENT_METHOD} />
            </CarouselItem>
          ))}
        </ShowIf>
      </CarouselContent>
    </Carousel>
  );
};

export default CarouselCourses;
