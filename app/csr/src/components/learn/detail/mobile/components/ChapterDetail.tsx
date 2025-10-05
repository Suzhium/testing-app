import ProgressBar from "@ramonak/react-progress-bar";
import clsx from "clsx";
import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import CorrectAnswer from "@/assets/learn/correct_answer.svg";
import WrongAnswer from "@/assets/learn/wrong_answer.svg";
import ShowIf from "@/components/show-if";
import type { IChapter } from "@/models";

import styles from "./ChapterDetail.module.scss";
import Paragraph from "./Paragraph";
import Quiz from "./Quiz";

interface ModuleDetailProps {
  selectedChapter: IChapter;
  chapterLength: number;
  onPageChange: (chapterId: string, pageId: string, page: number) => void;
  onCompleteChapter: (moduleCompleted: boolean) => void;
}

export default function ChapterDetail({ selectedChapter, chapterLength, onPageChange, onCompleteChapter }: ModuleDetailProps) {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [selectedAnswer, setSelectedAnswer] = useState<string>("");
  const [isAnswerChecked, setIsAnswerChecked] = useState<boolean>(false);
  const [isAnswerCorrect, setIsAnswerCorrect] = useState<boolean>(false);
  const [_scroll, setScroll] = useState<boolean>(false);

  useEffect(() => {
    window.addEventListener("scroll", () => {
      setScroll(window.scrollY > 50);
    });
  }, []);

  const displayedPage = selectedChapter.pages.find((page) => page.page === currentPage);

  const getNextButtonLabel = () => {
    if (displayedPage?.page_type === "question" && !isAnswerCorrect) {
      return "Check Answer";
    }

    if (isLastPage()) {
      if (isLastChapter()) {
        return "Complete Module";
      }
      return "Complete Chapter";
    }

    return "Next";
  };

  const checkAnswer = () => {
    setIsAnswerChecked(true);
    setIsAnswerCorrect(selectedAnswer === displayedPage?.correct_answers[0]);
  };

  const handleNextButtonClicked = () => {
    if (displayedPage?.page_type === "question" && !isAnswerCorrect) {
      checkAnswer();
      return;
    }

    if (isLastPage()) {
      onPageChange(selectedChapter.id, displayedPage?.id || "", currentPage);
      onCompleteChapter(isLastChapter());
      return;
    }

    if (displayedPage?.page_type === "paragraph" || isAnswerCorrect) {
      resetComponent();
      setCurrentPage(currentPage + 1);
      return;
    }
  };

  const resetComponent = () => {
    setSelectedAnswer("");
    setIsAnswerCorrect(false);
    setIsAnswerChecked(false);
  };

  const [searchParams, setSearchParams] = useSearchParams();

  const closeChapterDetail = () => {
    const newSearchParams = new URLSearchParams(searchParams);
    newSearchParams.set("chapter_id", "");
    setSearchParams(newSearchParams);
  };

  const isNextButtonDisabled = () => {
    return displayedPage?.page_type === "question" && !selectedAnswer;
  };

  useEffect(() => {
    onPageChange(selectedChapter.id, displayedPage?.id || "", currentPage);
  }, [currentPage]);

  const isLastPage = () => {
    return displayedPage?.page === selectedChapter.pages.length;
  };

  const isLastChapter = () => {
    return chapterLength === selectedChapter.chapter;
  };

  return (
    <div className={styles.chapterDetail}>
      <div className={clsx(styles.chapterDetail__header, styles.header)}>
        <X onClick={closeChapterDetail} className={styles.header__close} />
        <div className={styles.header__subHeading}>
          <span className={styles.header__chapter}>
            Chapter {selectedChapter.chapter} of {chapterLength}
          </span>
          <span className={styles.header__title}>{selectedChapter.title}</span>
        </div>
      </div>
      <div className={styles.chapterDetail__progressSection}>
        <ProgressBar
          className={styles.chapterDetail__progressBar}
          completed={selectedChapter.progress}
          height="4px"
          isLabelVisible={false}
          bgColor={"#fe5d33"}
        />
        <span className={styles.chapterDetail__progress}>{selectedChapter.progress}%</span>
      </div>
      <div className={styles.chapterDetail__content}>
        <ShowIf condition={displayedPage?.page_type === "paragraph"}>{!!displayedPage && <Paragraph paragraph={displayedPage} />}</ShowIf>
        <ShowIf condition={displayedPage?.page_type === "question"}>
          {!!displayedPage && (
            <div>
              <ShowIf condition={isAnswerChecked}>
                <ShowIf condition={isAnswerCorrect}>
                  <div className={styles.chapterDetail__message}>
                    <img src={CorrectAnswer} alt="correct answer" />
                    You're Right!
                  </div>
                </ShowIf>
                <ShowIf condition={!isAnswerCorrect}>
                  <div className={styles.chapterDetail__message}>
                    <img src={WrongAnswer} alt="wrong answer" />
                    Not Quite! Try Again!
                  </div>
                </ShowIf>
              </ShowIf>
              <Quiz quiz={displayedPage} selectedAnswer={selectedAnswer} onSelectAnswer={(answer: string) => setSelectedAnswer(answer)} />
            </div>
          )}
        </ShowIf>
      </div>
      <div className={styles.chapterDetail__buttons}>
        <button
          type="button"
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
          className={styles.chapterDetail__backButton}
        >
          Back
        </button>
        <button type="button" disabled={isNextButtonDisabled()} onClick={handleNextButtonClicked} className={styles.chapterDetail__nextButton}>
          {getNextButtonLabel()}
        </button>
      </div>
    </div>
  );
}
