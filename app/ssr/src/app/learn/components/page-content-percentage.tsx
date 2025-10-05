"use client";

import { useApiMutateModuleProgress } from "@/api/learn/modules";
import BlockPercentage from "@/components/learn/block-percentage";
import { TLearnChapter, TLearnCourse, TLearnModule, TLearnPage } from "@/types/learn";
import { type FC, useCallback, useEffect } from "react";

type PageContentPercentageProps = {
  percentage: number;
  courseId?: TLearnCourse["id"];
  moduleId: TLearnModule["id"];
  chapterId: TLearnChapter["id"];
  pageId?: TLearnPage["id"];
};

const PageContentPercentage: FC<PageContentPercentageProps> = ({ percentage, courseId, moduleId, chapterId, pageId }) => {
  const { mutate } = useApiMutateModuleProgress({});

  const updatePercentage = useCallback(() => {
    if (!pageId) return;

    mutate({
      course_id: courseId,
      module_id: moduleId,
      chapter_id: chapterId,
      page_id: pageId,
      type: "RT",
    });
  }, [pageId, percentage]);

  useEffect(() => {
    updatePercentage();
  }, [percentage]);

  return <BlockPercentage percentage={percentage} className="bg-neutral-n400" />;
};

export default PageContentPercentage;
