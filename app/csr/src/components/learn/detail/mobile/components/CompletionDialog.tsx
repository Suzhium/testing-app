import { X } from "lucide-react";

import CompleteLessonGif from "@/assets/learn/completeLesson.gif";
import ShowIf from "@/components/show-if";

import type { dialogStateTypes } from "../../types";
import styles from "./CompletionDialog.module.scss";

interface CompletionDialogProps {
  currentState: dialogStateTypes;
  closeDialog: () => void;
  chaptersLeft: number;
  onCompleteChapter: () => void;
}

export default function CompletionDialog({ currentState, closeDialog, chaptersLeft, onCompleteChapter }: CompletionDialogProps) {
  return (
    <div className={styles.completionDialog}>
      <X onClick={closeDialog} className={styles.completionDialog__close} />
      <div className={styles.completionDialog__content}>
        <span className={styles.completionDialog__title}>{currentState === "CHAPTER_COMPLETED" ? "Chapter" : "Module"} Completed</span>
        <img className={styles.completionDialog__image} src={CompleteLessonGif} alt="complete lesson" />
        <ShowIf condition={currentState === "CHAPTER_COMPLETED"}>
          <span className={styles.completionDialog__description}>
            You’re almost there! Just <span className={styles.completionDialog__chapters}>{chaptersLeft} more chapters</span> to go to complete this
            module.
          </span>
        </ShowIf>
        <button type="button" className={styles.completionDialog__continueButton} onClick={onCompleteChapter}>
          {currentState === "CHAPTER_COMPLETED" ? "Continue" : "Complete Module"}
        </button>
      </div>
    </div>
  );
}
