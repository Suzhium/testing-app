import { Suspense, lazy, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";

import { Async } from "@/components/async";
import Spin from "@/components/common/spin";
import ShowIf from "@/components/show-if";
import { Breakpoints, useBreakpoint } from "@/hooks/use-breakpoint";
import type { IChapter, IModule } from "@/models";
import { useGetModuleDetail, useUpdateProgress } from "@/query";

const ModuleDetailDesktop = lazy(() => import("@/components/learn/detail/desktop/ModuleDetail"));
const ModuleDetailMobile = lazy(() => import("@/components/learn/detail/mobile/ModuleDetail"));

export function Component() {
  // State
  const { id } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const [moduleDetail, setModuleDetail] = useState<IModule>({
    id: "",
    header_img_url: "",
    thumbnail_img_url: "",
    pillar: "",
    last_updated_by: "",
    last_page_id: "",
    last_chapter_id: "",
    progress: 0,
    updated_at: "",
    is_visible: false,
    description: "",
    title: "",
    status: "",
    is_free: false,
    chapters: [
      {
        id: "",
        chapter: 0,
        progress: 0,
        description: "",
        title: "",
        is_free: false,
        pages: [
          {
            id: "",
            description: "",
            title: "",
            image_urls: "",
            page: 0,
            page_type: "",
            answers: [{ value: "", text: "" }],
            correct_answers: [""],
            question: "",
            is_free: false,
          },
        ],
      },
    ],
  });

  const [selectedChapter, setSelectedChapter] = useState<IChapter>({
    id: "",
    chapter: 0,
    progress: 0,
    description: "",
    title: "",
    is_free: false,
    pages: [
      {
        id: "",
        description: "",
        title: "",
        image_urls: "",
        page: 0,
        page_type: "",
        answers: [{ value: "", text: "" }],
        correct_answers: [""],
        question: "",
        is_free: false,
      },
    ],
  });

  // Query
  const getModuleDetail = useGetModuleDetail();
  const updateProgress = useUpdateProgress();

  // Hooks
  const breakpoint = useBreakpoint();

  // Functions
  const handleSelectChapter = (id: string) => {
    const chapter = moduleDetail.chapters.find((chapter) => chapter.id === id);

    if (chapter) setSelectedChapter(chapter);

    const newSearchParams = new URLSearchParams(searchParams);
    newSearchParams.set("chapter_id", id);
    setSearchParams(newSearchParams);
  };

  const handleUpdateProgress = (chapterId: string, pageId: string, page: number) => {
    if (!chapterId || !pageId) return;

    const foundChapter = moduleDetail.chapters.find((chapter) => chapter.id === chapterId);
    if (foundChapter?.progress !== undefined && foundChapter?.pages) {
      foundChapter.progress = Math.trunc((page / foundChapter?.pages.length) * 100);
      setModuleDetail({
        ...moduleDetail,
        chapters: moduleDetail.chapters.map((chapter) => (chapter.id === chapterId ? foundChapter : chapter)),
      });
      updateProgress.mutateAsync({
        moduleId: moduleDetail.id,
        chapterId: chapterId,
        pageId: pageId,
      });
      setSelectedChapter(foundChapter);
    }
  };

  const handleCompleteChapter = (chapterNumber: number) => {
    const nextChapterId = moduleDetail.chapters.find((chapter) => chapter.chapter === chapterNumber)?.id;

    if (nextChapterId) handleSelectChapter(nextChapterId);
  };

  const isChapterFree = (chapterNumber: number) => {
    const chapter = moduleDetail.chapters.find((chapter) => chapter.chapter === chapterNumber);
    return !!chapter?.is_free;
  };

  const init = async () => {
    const moduleDetail = await getModuleDetail.mutateAsync({ id: id ?? "" });
    const chapterId = searchParams.get("chapter_id") ?? moduleDetail.data.chapters.find((chapter) => chapter.chapter === 1)?.id;

    const chapter = moduleDetail.data.chapters.find((chapter) => chapter.id === chapterId);

    if (chapter) setSelectedChapter(chapter);

    const newSearchParams = new URLSearchParams(searchParams);
    newSearchParams.set("chapter_id", chapterId ?? "");

    setModuleDetail(moduleDetail.data);
    setSearchParams(newSearchParams);
  };

  return (
    <Async request={init} skeleton={<Spin />}>
      <ShowIf condition={breakpoint > Breakpoints.sm}>
        <Suspense fallback={<Spin />}>
          <ModuleDetailDesktop
            module={moduleDetail}
            selectedChapter={selectedChapter}
            onSelectChapter={handleSelectChapter}
            onUpdateProgress={handleUpdateProgress}
            onCompleteChapter={handleCompleteChapter}
            isChapterFree={isChapterFree}
          />
        </Suspense>
      </ShowIf>
      <ShowIf condition={breakpoint <= Breakpoints.sm}>
        <Suspense fallback={<Spin />}>
          <ModuleDetailMobile
            module={moduleDetail}
            selectedChapter={selectedChapter}
            onSelectChapter={handleSelectChapter}
            onUpdateProgress={handleUpdateProgress}
            onCompleteChapter={handleCompleteChapter}
            isChapterFree={isChapterFree}
          />
        </Suspense>
      </ShowIf>
    </Async>
  );
}
