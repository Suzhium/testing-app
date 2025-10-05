"use client";
import { tokenAtom } from "@/atoms";
import HeaderMobile from "@/components/header-mobile";
import { Icon } from "@/components/icon";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { getIsChapterLocked } from "@/lib/learn";
import { cn } from "@/lib/utils";
import { TLearnChapter, TLearnCourse, TLearnModule, TLearnPageAnswerValue } from "@/types/learn";
import { useAtom } from "jotai";
import { FC, useEffect, useRef, useState } from "react";
import { DialogCompletedProps } from "./dialogs/dialog-completed";
import DialogCourseChapterCompletedAsUserWithSubscription from "./dialogs/dialog-course-chapter-completed-as-user-with-subscription";
import DialogCourseChapterCompletedAsUserWithoutSubscription from "./dialogs/dialog-course-chapter-completed-as-user-without-subscription";
import DialogCourseCompleted from "./dialogs/dialog-course-completed";
import DialogCourseModuleCompleted from "./dialogs/dialog-course-module-completed";
import DialogModuleChapterCompletedAsGuest from "./dialogs/dialog-module-chapter-completed-as-guest";
import DialogModuleChapterCompletedAsUser from "./dialogs/dialog-module-chapter-completed-as-user";
import DialogModuleCompleted from "./dialogs/dialog-module-completed";
import PageContentPercentage from "./page-content-percentage";
import PageContentSidebar from "./page-content-sidebar";
import PageContentTypeQuiz from "./page-content-type-quiz";
import PageContentTypeText from "./page-content-type-text";

export type PageContentSource = "module" | "course";

type PageContentProps = {
  subscribed?: boolean;
  source: PageContentSource;
  courseId?: TLearnCourse["id"];
  module: TLearnModule;
  chapter: TLearnChapter;
  remainingUncompletedChapters: number;
  remainingUncompletedChaptersExcludeActive: number;
  remainingUncompletedModules: number;
  remainingUncompletedModulesExcludeActive: number;
  chapters: Array<TLearnChapter>;
  percentage: number;
  totalPages: number;
  chapterHasCompleted: boolean;
  setChapterHasCompleted: (completed: boolean) => void;
  backPath: string;
  nextPath: string;
  page: number;
  canGoPrevPage: boolean;
  canGoNextPage: boolean;
  onClickPrev?: (page: number) => void;
  onClickNext?: (page: number) => void;
};

const IconCorrect = () => (
  <Icon variant="filled" size="lg" className="text-primary-p500">
    check_circle
  </Icon>
);

const IconIncorrect = () => (
  <Icon variant="filled" size="lg" className="text-neutral-n700">
    cancel
  </Icon>
);

const PageContent: FC<PageContentProps> = ({
  subscribed = false,
  source,
  courseId,
  module,
  chapter,
  remainingUncompletedChapters,
  remainingUncompletedChaptersExcludeActive,
  remainingUncompletedModules,
  remainingUncompletedModulesExcludeActive,
  chapters,
  percentage,
  totalPages,
  chapterHasCompleted,
  setChapterHasCompleted,
  backPath,
  nextPath,
  page,
  canGoPrevPage,
  canGoNextPage,
  onClickPrev,
  onClickNext,
}) => {
  const hasPage = totalPages > 0;
  const pageData = hasPage && chapter.pages ? chapter.pages[page - 1] : undefined;

  // Store the selected answer
  const [selectedAnswer, setSelectedAnswer] = useState<TLearnPageAnswerValue>("");

  // Store the previously selected answer to show the incorrect answer
  const [previouslySelectedAnswer, setPreviouslySelectedAnswer] = useState<TLearnPageAnswerValue>("");

  // Store the submission state of the answer
  const [answerSubmitted, setAnswerSubmitted] = useState<boolean>(false);

  // Store the state of whether the user has selected the correct answer
  const [hasSelectedCorrectAnswer, setHasSelectedCorrectAnswer] = useState<boolean>(false);

  const isQuestionPage = pageData?.page_type === "question";
  const contentRef = useRef<HTMLDivElement>(null);
  const [token] = useAtom(tokenAtom);

  // Reset quiz state when page changes
  useEffect(() => {
    setSelectedAnswer("");
    setPreviouslySelectedAnswer("");
    setAnswerSubmitted(false);
    setHasSelectedCorrectAnswer(false);
  }, [page]);

  // Only allow the user to go to the next page if they have selected an answer and submitted it or if the page is not a question page
  const allowedToContinue = isQuestionPage ? hasSelectedCorrectAnswer : true;
  const isLastPage = totalPages > 0 ? page === totalPages : true;

  const checkAnswer = () => {
    setAnswerSubmitted(false);
    setHasSelectedCorrectAnswer(false);
    setPreviouslySelectedAnswer(selectedAnswer);

    // If user has selected the correct answer
    if (pageData?.correct_answers && [...pageData.correct_answers].includes(selectedAnswer)) {
      setHasSelectedCorrectAnswer(true);

      if (isLastPage) setChapterHasCompleted(true);
    }

    setAnswerSubmitted(true);
    setSelectedAnswer("");
  };

  const goToPrevPage = () => {
    if (canGoPrevPage) {
      onClickPrev?.(page);
      contentRef.current?.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const goToNextPage = () => {
    if (allowedToContinue) {
      if (canGoNextPage) {
        onClickNext?.(page);
        contentRef.current?.scrollTo({ top: 0, behavior: "smooth" });
      }

      if (isLastPage) setChapterHasCompleted(true);
    }
  };

  const navigateAway = (path: string) => {
    window.location.href = path;
  };
  const DialogCompleted = (props: Partial<DialogCompletedProps>) => {
    // If the user access module page
    if (source === "module") {
      // If the user is logged in
      if (token.role === "user") {
        // If the user has completed all chapters in the module
        if (remainingUncompletedChaptersExcludeActive === 0) {
          return (
            <DialogModuleCompleted
              data={{ course_id: courseId, module_id: module.id, chapter_id: chapter.id, page_id: pageData?.id ?? "" }}
              onClickContinue={() => navigateAway(nextPath)}
              onClickBack={() => navigateAway(backPath)}
              onClickClose={() => navigateAway(backPath)} // Close only appears on mobile as X button on top right
              {...props}
            />
          );
        }

        // If the user has not completed all chapters in the module
        return (
          <DialogModuleChapterCompletedAsUser
            data={{ course_id: courseId, module_id: module.id, chapter_id: chapter.id, page_id: pageData?.id ?? "" }}
            remainingChapters={remainingUncompletedChaptersExcludeActive}
            onClickContinue={() => navigateAway(nextPath)}
            onClickBack={() => navigateAway(backPath)}
            onClickClose={() => navigateAway(backPath)} // Close only appears on mobile as X button on top right
            {...props}
          />
        );
      }

      // If the user is not logged in
      if (token.role === "guest")
        return (
          <DialogModuleChapterCompletedAsGuest
            data={{ course_id: courseId, module_id: module.id, chapter_id: chapter.id, page_id: pageData?.id ?? "" }}
            onClickContinue={() => {
              window.location.href = `/login?redirectTo=${nextPath}`;
            }}
            onClickBack={() => navigateAway(backPath)}
            onClickClose={() => navigateAway(backPath)} // Close only appears on mobile as X button on top right
            {...props}
          />
        );
    }

    // If the user access course page and logged in
    if (source === "course" && token.role === "user") {
      // If the user access course page, logged in, and not subscribed
      if (!subscribed) {
        return (
          <DialogCourseChapterCompletedAsUserWithoutSubscription
            data={{ course_id: courseId, module_id: module.id, chapter_id: chapter.id, page_id: pageData?.id ?? "" }}
            onClickContinue={() => {
              navigateAway(`/learn/courses/${courseId}/checkout`);
            }}
            onClickBack={() => navigateAway(backPath)}
            onClickClose={() => navigateAway(backPath)} // Close only appears on mobile as X button on top right
            {...props}
          />
        );
      }

      if (
        remainingUncompletedModules <= 1 &&
        remainingUncompletedModulesExcludeActive === 0 &&
        remainingUncompletedChapters <= 1 &&
        remainingUncompletedChaptersExcludeActive === 0
      ) {
        return (
          <DialogCourseCompleted
            data={{ course_id: courseId, module_id: module.id, chapter_id: chapter.id, page_id: pageData?.id ?? "" }}
            onClickContinue={() => navigateAway(nextPath)}
            onClickBack={() => navigateAway(backPath)}
            onClickClose={() => navigateAway(backPath)} // Close only appears on mobile as X button on top right
            {...props}
          />
        );
      }

      if (remainingUncompletedChapters === 1 && remainingUncompletedChaptersExcludeActive === 0) {
        return (
          <DialogCourseModuleCompleted
            data={{ course_id: courseId, module_id: module.id, chapter_id: chapter.id, page_id: pageData?.id ?? "" }}
            onClickContinue={() => navigateAway(nextPath)}
            onClickBack={() => navigateAway(backPath)}
            onClickClose={() => navigateAway(backPath)} // Close only appears on mobile as X button on top right
            {...props}
          />
        );
      }

      // If the user access course page, logged in, subscribed, has 1 module or more, and has 1 chapter or more
      if (remainingUncompletedChaptersExcludeActive > 0) {
        return (
          <DialogCourseChapterCompletedAsUserWithSubscription
            data={{ course_id: courseId, module_id: module.id, chapter_id: chapter.id, page_id: pageData?.id ?? "" }}
            remainingChapters={remainingUncompletedChaptersExcludeActive}
            onClickContinue={() => {
              navigateAway(nextPath);
            }}
            onClickBack={() => navigateAway(backPath)}
            onClickClose={() => navigateAway(backPath)} // Close only appears on mobile as X button on top right
            {...props}
          />
        );
      }
    }

    if (source === "course" && token.role === "guest") {
      return (
        <DialogCourseChapterCompletedAsUserWithoutSubscription
          data={{ course_id: courseId, module_id: module.id, chapter_id: chapter.id, page_id: pageData?.id ?? "" }}
          onClickContinue={() => {
            navigateAway(`/learn/courses/${courseId}/checkout`);
          }}
          onClickBack={() => navigateAway(backPath)}
          onClickClose={() => navigateAway(backPath)} // Close only appears on mobile as X button on top right
          {...props}
        />
      );
    }
  };

  const isLocked = getIsChapterLocked(chapter);

  return (
    <>
      <HeaderMobile
        hideBackButton
        className="desktop:hidden"
        right={
          <Button variant="ghost" size="icon" onClick={() => navigateAway(backPath)}>
            <Icon size="xl">close</Icon>
          </Button>
        }
      >
        <div className="space-y-1">
          <Text variant="overline">
            Chapter {chapter.chapter} of {chapters.length}
          </Text>
          <Text variant="subheading" className="line-clamp-1">
            {chapter.title}
          </Text>
        </div>
      </HeaderMobile>

      {/* 64px is header mobile's height, while 86px is desktop's navbar */}
      <div className="relative w-full max-w-7xl mx-auto h-[calc(100dvh-64px)] desktop:h-[calc(100dvh-86px)] flex flex-row overflow-hidden">
        <PageContentSidebar
          source={source}
          module={module}
          courseId={courseId}
          chapters={chapters}
          chapter={chapter}
          backPath={backPath}
          percentage={percentage}
        />

        <section className="relative desktop:ml-[424px] w-full h-full flex flex-row justify-between">
          {canGoPrevPage ? (
            <div className="hidden desktop:flex flex-none items-center justify-center order-first px-8">
              <Button variant="icon_secondary" size="icon_default" disabled={!canGoPrevPage} onClick={goToPrevPage}>
                <Icon size="xl">chevron_left</Icon>
              </Button>
            </div>
          ) : (
            <div className="hidden desktop:block w-11 mx-8" />
          )}

          <div className="hidden desktop:flex flex-none items-center justify-center order-last px-8">
            <Button variant="icon_secondary" size="icon_default" disabled={!allowedToContinue} onClick={goToNextPage}>
              <Icon size="xl">chevron_right</Icon>
            </Button>
          </div>

          <div id="content" ref={contentRef} className="flex-1 custom-scrollbar custom-scrollbar overflow-y-scroll pb-[87px] desktop:pb-0">
            <div className="w-full max-w-[552px] mx-auto px-5 desktop:px-0 py-8">
              <div className="hidden desktop:flex desktop:flex-col desktop:items-center desktop:justify-center desktop:gap-2">
                <Text variant="caption">
                  Chapter {chapter.chapter} of {chapters.length}
                </Text>
                <Text variant="subheading">{chapter.title}</Text>
              </div>

              <div className="space-y-6 desktop:space-y-8 desktop:pt-4">
                <PageContentPercentage
                  percentage={percentage}
                  courseId={courseId}
                  moduleId={module.id}
                  chapterId={chapter.id}
                  pageId={pageData?.id}
                />

                {/* <pre>{JSON.stringify({ page, totalPages, pageData, canGoNextPage, allowedToContinue }, null, 2)}</pre> */}
                {pageData ? (
                  <>
                    {!isQuestionPage && <PageContentTypeText data={pageData} />}

                    {isQuestionPage && (
                      <div className="max-w-[360px] mx-auto">
                        <PageContentTypeQuiz
                          data={pageData}
                          options={
                            pageData?.answers?.map((answer) => {
                              const isCurrentAnswer = selectedAnswer === answer.value;
                              const isPreviouslySelectedAnswer = previouslySelectedAnswer === answer.value;
                              const shouldBeDisabled = hasSelectedCorrectAnswer || isPreviouslySelectedAnswer;

                              // Set icon based on the answer state, default to empty div
                              let icon = <div key={`icon-${answer.value}`} className="size-7" />;

                              // If user already selected an answer and submitted it
                              if (isPreviouslySelectedAnswer && answerSubmitted) {
                                // If the answer is incorrect
                                if (!hasSelectedCorrectAnswer) icon = <IconIncorrect />;
                                // If the answer is correct
                                else if (hasSelectedCorrectAnswer) icon = <IconCorrect />;
                              }

                              // If user has previously selected an answer and it turned out to be incorrect
                              if (isPreviouslySelectedAnswer && !hasSelectedCorrectAnswer) {
                                icon = <IconIncorrect />;
                              }

                              return {
                                value: answer.value,
                                label: answer.text,
                                className: cn(
                                  "p-0",

                                  // For currently selected option
                                  isCurrentAnswer && "border-2 border-neutral-n700 bg-neutral-n300",

                                  // For option that has been selected and validated, and it turned to be incorrect
                                  isPreviouslySelectedAnswer && !hasSelectedCorrectAnswer && "border-1 border-neutral-n550 bg-neutral-n300",

                                  // For option that has been selected and validated, and it turned to be correct
                                  isPreviouslySelectedAnswer && hasSelectedCorrectAnswer && "border-1 border-primary-p500 !bg-primary-p50",
                                ),
                                disabled: shouldBeDisabled,
                                leftIcon: <div className="size-7" />,
                                rightIcon: icon,
                              };
                            }) ?? []
                          }
                          value={selectedAnswer}
                          onChange={(value) => {
                            setAnswerSubmitted(false);
                            setHasSelectedCorrectAnswer(false);
                            setSelectedAnswer(value);
                          }}
                        />

                        <Button
                          variant="default"
                          className="hidden desktop:block w-full mt-8 font-semibold"
                          disabled={isQuestionPage && !selectedAnswer}
                          onClick={checkAnswer}
                        >
                          Check Answer
                        </Button>
                      </div>
                    )}
                  </>
                ) : (
                  <Text className="text-center">{isLocked ? "You don't have access to this chapter." : "This chapter is empty."}</Text>
                )}
              </div>
            </div>
          </div>
        </section>
      </div>

      <div className="desktop:hidden fixed bottom-0 left-0 right-0 px-4 py-5 flex flex-row items-center gap-4 bg-neutral-n0 shadow-[0px_-5px_15px_-3px_rgba(0,_0,_0,_0.1)]">
        <Button variant="secondary" className="flex-1 font-semibold" disabled={!canGoPrevPage} onClick={goToPrevPage}>
          Back
        </Button>

        {isQuestionPage && !hasSelectedCorrectAnswer && (
          <Button variant="default" className="flex-1 font-semibold" disabled={isQuestionPage && !selectedAnswer} onClick={checkAnswer}>
            Check Answer
          </Button>
        )}

        {(!isQuestionPage || (isQuestionPage && hasSelectedCorrectAnswer)) && (
          <Button variant="default" className="flex-1 font-semibold" onClick={goToNextPage}>
            {canGoNextPage ? "Next" : "Finish Chapter"}
          </Button>
        )}
      </div>

      <DialogCompleted open={chapterHasCompleted} onOpenChange={(o) => setChapterHasCompleted(o)} />
    </>
  );
};

export default PageContent;
