"use client";

import PageChapterDetail from "@/app/learn/components/page-chapter-detail";
import { useModuleDetail } from "@/hooks/use-module-detail";
import { useParams } from "next/navigation";
import { FC } from "react";

type ChapterDetailProps = {};

const ChapterDetail: FC<ChapterDetailProps> = () => {
  const params = useParams<{ courseId?: string; moduleId: string; chapterId?: string }>();
  const { module } = useModuleDetail();
  if (!module) return null;

  return (
    <>
      <PageChapterDetail moduleId={params.moduleId} chapterId={params.chapterId} module={module} chapters={module.chapters || []} />
    </>
  );
};

export default ChapterDetail;
