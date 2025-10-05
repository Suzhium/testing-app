"use client";

import PageChapterDetail from "@/app/learn/components/page-chapter-detail";
import { useCourseDetail } from "@/hooks/use-course-detail";
import { useModuleDetail } from "@/hooks/use-module-detail";
import { useParams } from "next/navigation";
import { FC } from "react";

type ChapterDetailProps = {};

const ChapterDetail: FC<ChapterDetailProps> = () => {
  const params = useParams<{ courseId: string; moduleId: string; chapterId?: string }>();
  const { course } = useCourseDetail();
  const { module } = useModuleDetail();
  if (!course || !module) return null;

  return (
    <>
      <PageChapterDetail
        subscribed={["ACTIVE", "CANCELLED"].includes(course.subscription_status)}
        moduleId={params.moduleId}
        chapterId={params.chapterId}
        courseId={params.courseId}
        module={module}
        chapters={module?.chapters || []}
      />
    </>
  );
};

export default ChapterDetail;
