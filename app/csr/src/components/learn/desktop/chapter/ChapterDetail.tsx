import ProgressBar from "@ramonak/react-progress-bar";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import CorrectAnswer from "@/assets/learn/correct_answer.svg";
import WrongAnswer from "@/assets/learn/wrong_answer.svg";
import ShowIf from "@/components/show-if";
import type { IChapter } from "@/models";
import { Paragraph, Quiz } from "../page";
import styles from "./ChapterDetail.module.scss";

interface chapterDetailProps {
  selectedChapter: IChapter;
  chapterLength: number;
  onPageChange: (chapterId: string, pageId: string, page: number) => void;
  onCompleteChapter: (moduleCompleted: boolean) => void;
  currentPage: number;
  onChangePage: (increment: number) => void;
}

export default function ChapterDetail({
  selectedChapter,
  chapterLength,
  onPageChange,
  onCompleteChapter,
  currentPage,
  onChangePage,
}: chapterDetailProps) {
  const [searchParams] = useSearchParams();
  const [isAnswerChecked, setIsAnswerChecked] = useState<boolean>(false);
  const [isAnswerCorrect, setIsAnswerCorrect] = useState<boolean>(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string>("");

  const page = selectedChapter.pages.find((page) => page.page === currentPage);
  useEffect(() => {
    onPageChange(selectedChapter.id, page?.id || "", currentPage);
  }, [currentPage]);

  const getNextButtonLabel = () => {
    if (page?.page_type === "question" && !isAnswerCorrect) {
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
    setIsAnswerCorrect(selectedAnswer === page?.correct_answers[0]);
  };

  const handleNextButtonClicked = () => {
    if (page?.page_type === "question" && !isAnswerCorrect) {
      checkAnswer();
      return;
    }

    if (isLastPage()) {
      onPageChange(selectedChapter.id, page?.id || "", currentPage);
      onCompleteChapter(isLastChapter());
      return;
    }

    if (page?.page_type === "paragraph" || isAnswerCorrect) {
      resetComponent();
      onChangePage(1);
      return;
    }
  };

  const isNextButtonDisabled = () => {
    return page?.page_type === "question" && !selectedAnswer;
  };

  const isLastPage = () => {
    return page?.page === selectedChapter.pages.length;
  };

  const isLastChapter = () => {
    return chapterLength === selectedChapter.chapter;
  };

  const resetComponent = () => {
    setSelectedAnswer("");
    setIsAnswerCorrect(false);
    setIsAnswerChecked(false);
  };

  return (
    <div
      style={{
        display: searchParams.get("chapter_id") ? "flex" : "none",
      }}
      className={styles.chapterDetail}
    >
      <span className={styles.chapterDetail__chapterNumber}>
        Chapter {selectedChapter.chapter} of {chapterLength}
      </span>
      <span className={styles.chapterDetail__title}>{selectedChapter.title}</span>
      <div className={styles.chapterDetail__progress}>
        <ProgressBar completed={selectedChapter.progress} width="40vw" height="4px" isLabelVisible={false} bgColor={"#fe5d33"} />
        <span>{selectedChapter.progress}%</span>
      </div>
      <ShowIf condition={page?.page_type === "paragraph"}>{page !== undefined && <Paragraph paragraph={page} />}</ShowIf>
      <ShowIf condition={page?.page_type === "question"}>
        {page !== undefined && (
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
            <Quiz quiz={page} selectedAnswer={selectedAnswer} onSelectAnswer={(answer: string) => setSelectedAnswer(answer)} />
          </div>
        )}
      </ShowIf>
      <div className={styles.chapterDetail__buttons}>
        <button type="button" className={styles.chapterDetail__previousButton} disabled={currentPage <= 1} onClick={() => onChangePage(-1)}>
          Back
        </button>
        <button type="submit" className={styles.chapterDetail__nextButton} disabled={isNextButtonDisabled()} onClick={handleNextButtonClicked}>
          {getNextButtonLabel()}
        </button>
      </div>
    </div>
  );
}
