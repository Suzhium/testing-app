import { useParams } from "next/navigation";
import { type FC, Fragment } from "react";

import { Icon } from "@/components/icon";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Text } from "@/components/ui/text";
import { getIsChapterLocked, getStatusLabel } from "@/lib/learn";
import { cn } from "@/lib/utils";
import { TLearnChapter, TLearnCourse } from "@/types/learn";

import { PageContentSource } from "./page-content";

type SectionModuleSyllabusProps = {
  source: PageContentSource;
  courseId?: TLearnCourse["id"];
  chapters: TLearnChapter[];
  chapterId?: TLearnChapter["id"];
  overridePercentage?: number;
};

type SectionModuleSyllabusContentProps = {
  chapter: TLearnChapter;
  activeChapterId?: TLearnChapter["id"];
  isLocked: boolean;
  overridePercentage?: number;
};

const Content = ({ chapter, activeChapterId, isLocked, overridePercentage }: SectionModuleSyllabusContentProps) => {
  const isActive = activeChapterId === chapter.id;
  let progress = chapter.progress;

  if (activeChapterId === chapter.id) {
    if (overridePercentage) {
      progress = overridePercentage;
    }
  }

  return (
    <div className={cn("p-3 space-y-3 rounded-lg", isActive ? "bg-primary-p50" : "bg-neutral-n200")}>
      <div className="flex flex-row items-start justify-between">
        <div className="space-y-1">
          <Text variant="overline">Chapter {chapter.chapter}</Text>
          <Text variant="body" className="font-medium">
            {chapter.title}
          </Text>
        </div>

        <Button variant="ghost" size="icon" disabled={isLocked} className={cn(isLocked && "cursor-not-allowed")}>
          <Icon>arrow_forward</Icon>
        </Button>
      </div>

      <div className="space-y-2">
        <div className="flex flex-row items-center justify-between">
          {chapter.status ? (
            <Text variant="caption" className="font-medium text-neutral-n700">
              {/* Currently active chapter should always be marked as IN_PROGRESS */}
              {getStatusLabel(isActive ? "IN_PROGRESS" : chapter.status)}
            </Text>
          ) : (
            <div />
          )}

          {isLocked ? (
            <Icon variant="filled" size="sm" className="text-neutral-n600">
              lock
            </Icon>
          ) : (
            <div />
          )}
        </div>

        <Progress value={progress} className={cn("h-1", isLocked && "bg-neutral-n500")} />
      </div>
    </div>
  );
};

const SectionModuleSyllabus: FC<SectionModuleSyllabusProps> = ({ source, courseId, chapters, chapterId, overridePercentage }) => {
  const params = useParams<{ moduleId: string }>();

  return (
    <section className="flex flex-col gap-4 px-4 mb-5 desktop:px-0 desktop:pb-9">
      {chapters.map((chapter, index) => {
        const isLocked = getIsChapterLocked(chapter);

        let previewPath =
          source === "course"
            ? courseId
              ? `/learn/courses/${courseId}/modules/${params.moduleId}/chapters/${chapter.id}`
              : null
            : `/learn/modules/${params.moduleId}/chapters/${chapter.id}`;

        if (chapter.last_page !== undefined) {
          previewPath = `${previewPath}?page=${chapter.last_page === 0 ? 1 : chapter.last_page}`;
        }

        return (
          // biome-ignore lint/suspicious/noArrayIndexKey: Dummy key
          <Fragment key={index}>
            {isLocked || previewPath === null ? (
              <Content chapter={chapter} activeChapterId={chapterId} isLocked={isLocked} overridePercentage={overridePercentage} />
            ) : (
              <a href={previewPath}>
                <Content chapter={chapter} activeChapterId={chapterId} isLocked={isLocked} overridePercentage={overridePercentage} />
              </a>
            )}
          </Fragment>
        );
      })}
    </section>
  );
};

export default SectionModuleSyllabus;
