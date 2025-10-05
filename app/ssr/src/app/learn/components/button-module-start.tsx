"use client";

import { Button } from "@/components/ui/button";
import { useModuleDetail } from "@/hooks/use-module-detail";
import Link from "next/link";
import { type FC, useMemo } from "react";

type ButtonModuleStartProps = {};

const ButtonModuleStart: FC<ButtonModuleStartProps> = () => {
  const { module } = useModuleDetail();
  if (!module) return null;

  const buttonLabel = module.status === "COMPLETED" ? "Learn Again" : module.status === "IN_PROGRESS" ? "Continue Learning" : "Start Learning";

  const lastPagePath = useMemo(() => {
    if (module.status === "COMPLETED") {
      const lastChapterId = module.chapters?.[module.chapters.length - 1]?.id;
      const lastPage = module.chapters?.[module.chapters.length - 1]?.pages?.length || 1;
      return `/learn/modules/${module.id}/chapters/${lastChapterId}?page=${lastPage}`;
    }

    const chapterId = module.last_chapter_id || module.chapters?.[0]?.id;
    const page = module.last_page === 0 ? 1 : module.last_page || 1;

    return `/learn/modules/${module.id}/chapters/${chapterId}?page=${page}`;
  }, [module]);

  return (
    <>
      <Button asChild className="w-full font-semibold">
        <Link href={lastPagePath}>{buttonLabel}</Link>
      </Button>
    </>
  );
};

export default ButtonModuleStart;
