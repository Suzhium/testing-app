import { Icon } from "@/components/icon";
import BadgeStatus from "@/components/learn/badge-status";
import ModuleAccordion from "@/components/learn/module-accordion";
import ModuleAccordionContent from "@/components/learn/module-accordion-content";
import ModuleAccordionItem from "@/components/learn/module-accordion-item";
import ModuleAccordionTrigger from "@/components/learn/module-accordion-trigger";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Text } from "@/components/ui/text";
import { useCourseDetail } from "@/hooks/use-course-detail";
import { getIsChapterLocked, getStatusLabel } from "@/lib/learn";
import { formatDuration } from "@/lib/number";
import { cn } from "@/lib/utils";
import { TLearnChapter } from "@/types/learn";
import { useParams } from "next/navigation";
import { type FC, Fragment } from "react";

type SectionSyllabusProps = {};

const Content = ({ index, chapter, isLocked }: { index: number; chapter: TLearnChapter; isLocked: boolean }) => (
  <div className="bg-neutral-n200 p-3 space-y-3 rounded-lg">
    <div className="flex flex-row justify-between items-start">
      <div className="space-y-1">
        <Text variant="overline">Chapter {index + 1}</Text>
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
            {getStatusLabel(chapter.status)}
          </Text>
        ) : (
          <div />
        )}

        {isLocked ? (
          <Icon variant="filled" size="sm" className="fill-red">
            lock
          </Icon>
        ) : (
          <div />
        )}
      </div>

      <Progress value={chapter.progress} className={cn("h-1", isLocked && "bg-neutral-n500")} />
    </div>
  </div>
);

const SectionSyllabus: FC<SectionSyllabusProps> = () => {
  const params = useParams<{ courseId: string; moduleId: string }>();

  const { course } = useCourseDetail();
  if (!course) return null;

  const modules = course?.modules || [];
  const firstModule = modules[0];

  return (
    <section className="space-y-6" id="syllabus">
      <Text variant="h4">Course Syllabus</Text>
      {modules.length === 0 && (
        <Alert className="bg-neutral-n0 flex gap-2 h-auto">
          <Icon size="sm">info</Icon>
          <AlertDescription>No modules available for this course</AlertDescription>
        </Alert>
      )}

      <ModuleAccordion type="single" collapsible defaultValue={`item-${firstModule.id}`}>
        {modules.map((module, moduleIndex) => {
          const chapters = module?.chapters || [];
          const noOfChapters = chapters?.length || 0;

          return (
            <ModuleAccordionItem key={`item-${module.id}`} value={`item-${module.id}`}>
              <ModuleAccordionTrigger>
                <div className="flex flex-col items-start space-y-1">
                  {module.status ? <BadgeStatus status={module.status} /> : <div />}

                  <Text variant="subheading" className="mt-1">
                    {moduleIndex + 1}. {module.title}
                  </Text>

                  <div>
                    <Text variant="body2" className="text-neutral-n700">
                      {noOfChapters} Chapter{noOfChapters > 1 ? "s" : ""} &bull; {formatDuration(module.time_remaining || 0)}
                    </Text>
                  </div>
                </div>
              </ModuleAccordionTrigger>
              <ModuleAccordionContent>
                <Text variant="body">{module.description}</Text>

                <div className="flex flex-col gap-3 mt-6">
                  {chapters.map((chapter, index) => {
                    const isLocked = getIsChapterLocked(chapter);

                    let previewPath = `/learn/courses/${params.courseId}/modules/${module.id}/chapters/${chapter.id}`;
                    if (chapter.last_page !== undefined) {
                      previewPath = `${previewPath}?page=${chapter.last_page === 0 ? 1 : chapter.last_page}`;
                    }

                    if (isLocked) {
                      return (
                        <Fragment key={[params.courseId, module.id, index].join("-")}>
                          <Content index={index} chapter={chapter} isLocked={isLocked} />
                        </Fragment>
                      );
                    }

                    return (
                      <a href={previewPath} key={[params.courseId, module.id, chapter.id].join("-")}>
                        <Content index={index} chapter={chapter} isLocked={isLocked} />
                      </a>
                    );
                  })}
                </div>
              </ModuleAccordionContent>
            </ModuleAccordionItem>
          );
        })}
      </ModuleAccordion>
    </section>
  );
};

export default SectionSyllabus;
