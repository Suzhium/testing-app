"use client";
import NavbarDesktop from "@/components/navbar-desktop";
import { useCourseDetail } from "@/hooks/use-course-detail";
import { TLearnChapter, TLearnModule } from "@/types/learn";
import { redirect } from "next/navigation";
import { useQueryState } from "nuqs";
import { FC, Fragment, useMemo, useState } from "react";
import PageContent, { PageContentSource } from "./page-content";

type PageChapterDetailProps = {
  subscribed?: boolean;
  courseId?: string;
  moduleId: string;
  chapterId?: string;
  module: TLearnModule;
  chapters: Array<TLearnChapter>;
};

const PageChapterDetail: FC<PageChapterDetailProps> = ({ subscribed = false, courseId, moduleId, chapterId, module, chapters }) => {
  const { course } = useCourseDetail();
  const [currentPage, setCurrentPage] = useQueryState<number>("page", {
    defaultValue: 1,
    parse: (value) => (value ? Number.parseInt(value, 10) : 1),
    serialize: (value) => value.toString(),
  });
  const [chapterHasCompleted, setChapterHasCompleted] = useState(false);
  const source: PageContentSource = courseId ? "course" : "module";

  const {
    activeChapter,
    // nextChapter,
    nextChapterPath,
    remainingUncompletedChapters,
    remainingUncompletedChaptersExcludeActive,
  } = useMemo(() => {
    const activeChapterIndex = chapters.findIndex((chapter) => chapter.id === chapterId);

    let remainingUncompletedChapters = 0;
    let remainingUncompletedChaptersExcludeActive = 0;
    const activeChapter = activeChapterIndex !== -1 ? chapters[activeChapterIndex] : null;

    if (activeChapterIndex !== -1) {
      // Find the next uncompleted chapter after the active chapter
      const nextUncompletedChapter = chapters.slice(activeChapterIndex + 1).find((ch) => ch.status !== "COMPLETED" && ch.id !== chapterId);

      // Count remaining uncompleted chapters including the active chapter
      remainingUncompletedChapters = chapters.filter((ch) => ch.status !== "COMPLETED").length;

      // Count remaining uncompleted chapters excluding the active chapter
      remainingUncompletedChaptersExcludeActive = chapters.filter((ch, index) => ch.status !== "COMPLETED" && index !== activeChapterIndex).length;

      // If a next uncompleted chapter is found, return it
      if (nextUncompletedChapter) {
        const lastPage =
          nextUncompletedChapter.last_page === undefined || nextUncompletedChapter.last_page === null || nextUncompletedChapter.last_page === 0
            ? 1
            : nextUncompletedChapter.last_page;
        return {
          activeChapter,
          // nextChapter: nextUncompletedChapter,
          nextChapterPath:
            source === "course"
              ? `/learn/courses/${courseId}/modules/${moduleId}/chapters/${nextUncompletedChapter.id}?page=${lastPage}`
              : `/learn/modules/${moduleId}/chapters/${nextUncompletedChapter.id}?page=${lastPage}`,
          remainingUncompletedChapters,
          remainingUncompletedChaptersExcludeActive,
        };
      }

      // If the active chapter is the last one, return the first uncompleted chapter that is not the active chapter
      const firstUncompletedChapter = chapters.find((ch) => ch.status !== "COMPLETED" && ch.id !== chapterId);
      if (firstUncompletedChapter) {
        const lastPage =
          firstUncompletedChapter.last_page === undefined || firstUncompletedChapter.last_page === null || firstUncompletedChapter.last_page === 0
            ? 1
            : firstUncompletedChapter.last_page;
        return {
          activeChapter,
          // nextChapter: firstUncompletedChapter,
          nextChapterPath:
            source === "course"
              ? `/learn/courses/${courseId}/modules/${moduleId}/chapters/${firstUncompletedChapter.id}?page=${lastPage}`
              : `/learn/modules/${moduleId}/chapters/${firstUncompletedChapter.id}?page=${lastPage}`,
          remainingUncompletedChapters,
          remainingUncompletedChaptersExcludeActive,
        };
      }
    }

    // If no next chapter is found, return null and the remaining chapters count
    remainingUncompletedChapters = chapters.filter((ch) => ch.status !== "COMPLETED").length;
    remainingUncompletedChaptersExcludeActive = chapters.filter((ch, index) => ch.status !== "COMPLETED" && index !== activeChapterIndex).length;
    return {
      activeChapter,
      // nextChapter: null,
      nextChapterPath: source === "course" ? `/learn/courses/${courseId}` : "/learn",
      remainingUncompletedChapters,
      remainingUncompletedChaptersExcludeActive,
    };
  }, [chapterId, chapters, moduleId, source, courseId]);

  const {
    // nextModule,
    nextModulePath,
    remainingUncompletedModules,
    remainingUncompletedModulesExcludeActive,
  } = useMemo(() => {
    const activeModuleIndex = course?.modules?.findIndex((module) => module.id === moduleId) ?? -1;

    let remainingUncompletedModules = 0;
    let remainingUncompletedModulesExcludeActive = 0;
    const activeModule = activeModuleIndex !== -1 ? course?.modules?.[activeModuleIndex] : null;

    if (activeModuleIndex !== -1) {
      // Find the next uncompleted module after the active module
      const nextUncompletedModule = course?.modules?.slice(activeModuleIndex + 1).find((mod) => mod.status !== "COMPLETED" && mod.id !== moduleId);

      // Count remaining uncompleted modules including the active module
      remainingUncompletedModules = course?.modules?.filter((mod) => mod.status !== "COMPLETED").length ?? 0;

      // Count remaining uncompleted modules excluding the active module
      remainingUncompletedModulesExcludeActive =
        course?.modules?.filter((mod, index) => index !== activeModuleIndex && mod.status !== "COMPLETED").length ?? 0;

      // If a next uncompleted module is found, return it
      if (nextUncompletedModule) {
        const lastChapterId = nextUncompletedModule.last_chapter_id ?? nextUncompletedModule.chapters?.[0]?.id;
        const lastPage =
          nextUncompletedModule.last_page === undefined || nextUncompletedModule.last_page === null || nextUncompletedModule.last_page === 0
            ? 1
            : nextUncompletedModule.last_page;
        return {
          activeModule,
          // nextModule: nextUncompletedModule,
          nextModulePath: `/learn/courses/${courseId}/modules/${nextUncompletedModule.id}/chapters/${lastChapterId}?page=${lastPage}`,
          remainingUncompletedModules,
          remainingUncompletedModulesExcludeActive,
        };
      }

      // If the active module is the last one, return the first uncompleted module that is not the active module
      const firstUncompletedModule = course?.modules?.find((mod) => mod.status !== "COMPLETED" && mod.id !== moduleId);
      if (firstUncompletedModule) {
        const lastChapterId = firstUncompletedModule.last_chapter_id ?? firstUncompletedModule.chapters?.[0]?.id;
        const lastPage =
          firstUncompletedModule.last_page === undefined || firstUncompletedModule.last_page === null || firstUncompletedModule.last_page === 0
            ? 1
            : firstUncompletedModule.last_page;
        return {
          activeModule,
          nextModule: firstUncompletedModule,
          nextModulePath: `/learn/courses/${courseId}/modules/${firstUncompletedModule.id}/chapters/${lastChapterId}?page=${lastPage}`,
          remainingUncompletedModules,
          remainingUncompletedModulesExcludeActive,
        };
      }
    }

    // If no next module is found, return null and the remaining modules count
    remainingUncompletedModules = course?.modules?.filter((mod) => mod.status !== "COMPLETED").length ?? 0;
    remainingUncompletedModulesExcludeActive = course?.modules?.filter((mod) => mod.status !== "COMPLETED" && mod.id !== moduleId).length ?? 0;
    return {
      activeModule,
      nextModule: null,
      nextModulePath: courseId ? `/learn/courses/${courseId}` : "/learn",
      remainingUncompletedModules,
      remainingUncompletedModulesExcludeActive,
    };
  }, [moduleId, courseId, course]);

  const { totalPages, percentage, canGoPrevPage, canGoNextPage } = useMemo(() => {
    const activeChapterIndex = chapters.findIndex((chapter) => chapter.id === chapterId);
    const activeChapter = activeChapterIndex !== -1 ? chapters[activeChapterIndex] : chapters[0];
    const totalPages = activeChapter.pages?.length || 0;

    const perPagePercentage = totalPages > 0 ? 100 / totalPages : 100;
    const currentPercentage = perPagePercentage * currentPage;

    let percentage = currentPercentage;
    if (percentage > 100) percentage = 100;

    return { totalPages, percentage, canGoPrevPage: currentPage > 1, canGoNextPage: currentPage < totalPages };
  }, [currentPage, chapterId, chapters]);

  const { backPath, nextPath } = useMemo(() => {
    if (source === "module") {
      const basePath = `/learn/modules/${moduleId}`;
      return {
        backPath: basePath,
        nextPath: nextChapterPath,
      };
    }

    const basePath = `/learn/courses/${courseId}`;
    return {
      backPath: basePath,
      nextPath: remainingUncompletedChaptersExcludeActive > 0 ? nextChapterPath : nextModulePath,
    };
  }, []);

  if (activeChapter === null) {
    return redirect(`/learn/modules/${moduleId}`);
  }

  return (
    <Fragment>
      <NavbarDesktop />
      {/* {process.env.NODE_ENV === "development" && (
        <div className="bg-neutral-n100 p-4 m-4 rounded-xl">
          <Text as="pre" variant="body2">
            {JSON.stringify(
              {
                source,
                percentage,
                activeChapter: activeChapter?.title,
                remainingUncompletedChapters,
                remainingUncompletedChaptersExcludeActive,
                remainingUncompletedModules,
                remainingUncompletedModulesExcludeActive,
                nextChapter: nextChapter ? nextChapter?.title : "No Next Chapter",
                nextChapterPath,
                nextModule: nextModule ? nextModule?.title : "No Next Module",
                nextModulePath,
                backPath,
                nextPath,
              },
              null,
              2,
            )}
          </Text>
        </div>
      )} */}
      <PageContent
        subscribed={subscribed}
        source={source}
        courseId={courseId}
        module={module}
        chapter={activeChapter}
        remainingUncompletedChapters={remainingUncompletedChapters}
        remainingUncompletedChaptersExcludeActive={remainingUncompletedChaptersExcludeActive}
        remainingUncompletedModules={remainingUncompletedModules}
        remainingUncompletedModulesExcludeActive={remainingUncompletedModulesExcludeActive}
        chapters={chapters}
        percentage={percentage}
        totalPages={totalPages}
        chapterHasCompleted={chapterHasCompleted}
        setChapterHasCompleted={setChapterHasCompleted}
        backPath={backPath}
        nextPath={nextPath}
        page={currentPage}
        canGoPrevPage={canGoPrevPage}
        canGoNextPage={canGoNextPage}
        onClickPrev={() => {
          if (canGoPrevPage) setCurrentPage((prev) => prev - 1);
        }}
        onClickNext={() => {
          if (canGoNextPage) setCurrentPage((prev) => prev + 1);
        }}
      />
    </Fragment>
  );
};

export default PageChapterDetail;
