"use client";

import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import { THomeHighlight } from "@/types/home";
import { FC } from "react";
import CardCourse from "./card-course";

export type CarouselCoursesProps = {};

const courses: Array<THomeHighlight> = [
  {
    name: "Egg Freezing",
    path: "/egg-freezing",
    imagePath: "/homepage/image/ZOR-PUB_il-navigate-egg-freezing.jpeg",
  },
  {
    name: "In-Vitro Fertilisation",
    path: "/ivf",
    imagePath: "/homepage/image/ZOR-PUB_il-navigate-ivf.jpeg",
  },
  {
    name: "Menopause",
    path: "/menopause",
    imagePath: "/homepage/image/ZOR-PUB_il-navigate-menopause.jpeg",
  },
];

const CarouselCourses: FC<CarouselCoursesProps> = () => {
  return (
    <div className="w-full">
      <Carousel opts={{ align: "center", dragFree: true }}>
        <CarouselContent className="items-stretch -ml-4 desktop:-ml-6">
          {courses.map((course) => (
            <CarouselItem key={course.name} className="flex-none pl-4 desktop:pl-6 min-w-0 basis-11/12 desktop:basis-1/3">
              <CardCourse course={course} />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
  );
};

export default CarouselCourses;
