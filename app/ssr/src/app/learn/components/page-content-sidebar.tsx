"use client";

import { Icon } from "@/components/icon";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { TLearnChapter, TLearnCourse, TLearnModule } from "@/types/learn";
import type { FC } from "react";
import { PageContentSource } from "./page-content";
import SectionModuleSyllabus from "./section-module-syllabus";

type PageContentSidebarProps = {
  module: TLearnModule;
  source: PageContentSource;
  courseId?: TLearnCourse["id"];
  chapters: Array<TLearnChapter>;
  chapter: TLearnChapter;
  backPath: string;
  percentage: number;
};

const PageContentSidebar: FC<PageContentSidebarProps> = ({ module, source, courseId, chapters, chapter, backPath, percentage }) => {
  return (
    <section className="hidden desktop:block absolute inset-y-0 left-0 w-[424px] h-full custom-scrollbar overflow-y-scroll border-r">
      <Button variant="icon" size="icon_default" className="mt-8">
        <a href={backPath} className="!leading-[0]">
          <Icon size="xl">arrow_left_alt</Icon>
        </a>
      </Button>

      <div className="mt-3 space-y-5 desktop:pr-8">
        <Text variant="h5">{module.title}</Text>
        <SectionModuleSyllabus source={source} courseId={courseId} chapters={chapters} chapterId={chapter.id} overridePercentage={percentage} />
      </div>
    </section>
  );
};

export default PageContentSidebar;
