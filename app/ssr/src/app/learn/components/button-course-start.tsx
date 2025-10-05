"use client";

import { Button } from "@/components/ui/button";
import { useCourseDetail } from "@/hooks/use-course-detail";
import Link from "next/link";
import { type FC, useMemo } from "react";

type ButtonCourseStartProps = {};

const ButtonCourseStart: FC<ButtonCourseStartProps> = () => {
  const { course } = useCourseDetail();

  if (!course) return null;

  const buttonLabel =
    course.progress_status === "COMPLETED" ? "Learn Again" : course.progress_status === "IN_PROGRESS" ? "Continue Learning" : "Start Learning";

  const lastPagePath = useMemo(() => {
    if (course.progress_status === "COMPLETED") {
      const lastModule = course.modules?.slice(-1)[0];
      const lastChapter = lastModule?.chapters?.slice(-1)[0];
      const lastPage = lastChapter?.pages?.length || 1;
      const moduleId = lastModule?.id;
      const chapterId = lastChapter?.id;
      return `/learn/courses/${course.id}/modules/${moduleId}/chapters/${chapterId}?page=${lastPage}`;
    }

    const moduleId = course.last_module_id || course.modules?.[0]?.id;
    const chapterId = course.last_chapter_id || course.modules?.[0]?.chapters?.[0]?.id;
    const page = course.last_page === 0 ? 1 : course.last_page || 1;

    return `/learn/courses/${course.id}/modules/${moduleId}/chapters/${chapterId}?page=${page}`;
  }, [course]);

  return (
    <>
      <Button asChild className="w-full font-semibold desktop:w-auto">
        {["ACTIVE", "CANCELLED"].includes(course.subscription_status) ? (
          <Link href={lastPagePath}>{buttonLabel}</Link>
        ) : (
          <Link href={`/learn/courses/${course.id}/checkout`}>Get 12-Month Access</Link>
        )}
      </Button>
    </>
  );
};

export default ButtonCourseStart;
