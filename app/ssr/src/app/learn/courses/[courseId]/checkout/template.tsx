"use client";

import { useApiGetCourseDetail } from "@/api/learn/courses";
import HeaderMobile from "@/components/header-mobile";
import Spin from "@/components/spin";
import { Text } from "@/components/ui/text";
import { CourseDetailProvider, useCourseDetail } from "@/hooks/use-course-detail";
import { ModuleDetailProvider } from "@/hooks/use-module-detail";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Fragment, useEffect } from "react";

const Wrapper = ({ children }: { children: React.ReactNode }) => {
  const { courseId } = useParams<{ courseId: string }>();
  const { course, setCourse } = useCourseDetail();

  const { data: dataCourse, isFetching: isFetchingCourse, isSuccess: isSuccessfullyLoadCourse } = useApiGetCourseDetail({ id: courseId });

  useEffect(() => {
    if (isSuccessfullyLoadCourse) {
      setCourse(dataCourse.data);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isSuccessfullyLoadCourse, dataCourse]);

  const isFetching = isFetchingCourse;

  if (isFetching) {
    return <Spin />;
  }

  if (!course || !module) return null;

  if (isSuccessfullyLoadCourse && course && ["ACTIVE", "CANCELLED"].includes(course.subscription_status)) {
    window.location.replace(`${process.env.NEXT_PUBLIC_APP_URL}/learn/courses/${course.id}`);
  }

  return (
    <Fragment>
      <header
        className={cn(
          "hidden",
          "desktop:bg-neutral-n100 desktop:py-[25px] desktop:px-[64px]",
          "desktop:flex desktop:flex-row desktop:justify-start desktop:items-center desktop:gap-5",
        )}
      >
        <Link href="/">
          <Image alt="" src="/zora.svg" width={77} height={20} className="pointer-events-none select-none" />
        </Link>

        <span className="user-select-none">|</span>

        <Text variant="h5" className="text-neutral-n700">
          Checkout
        </Text>
      </header>

      <HeaderMobile className="desktop:hidden bg-neutral-100" title="Checkout" />

      {children}
    </Fragment>
  );
};

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <CourseDetailProvider>
      <ModuleDetailProvider>
        <Wrapper>{children}</Wrapper>
      </ModuleDetailProvider>
    </CourseDetailProvider>
  );
}
