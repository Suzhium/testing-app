import clsx from "clsx";
import { useAtom } from "jotai";
import { useState } from "react";
import Modal from "react-modal";
import { useNavigate } from "react-router-dom";

import CompleteLessonGif from "@/assets/learn/completeLesson.gif";
import { membershipAtom, tokenAtom } from "@/atoms";
import { ChapterDetail, ChapterList } from "@/components/learn/desktop";
import ShowIf from "@/components/show-if";
import type { IChapter, IModule } from "@/models";

import FreeTrial from "../../free-trial/desktop/FreeTrial";
import type { dialogStateTypes } from "../types";
import styles from "./ModuleDetail.module.scss";

interface ModuleDetailProps {
  module: IModule;
  selectedChapter: IChapter;
  onSelectChapter: (id: string) => void;
  onUpdateProgress: (chapterId: string, pageId: string, page: number) => void;
  onCompleteChapter: (chapter: number) => void;
  isChapterFree: (chapter: number) => boolean;
}

export default function ModuleDetail({
  module,
  selectedChapter,
  onSelectChapter,
  onUpdateProgress,
  onCompleteChapter,
  isChapterFree,
}: ModuleDetailProps) {
  const [dialogState, setDialogState] = useState<dialogStateTypes>("HIDDEN");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const navigate = useNavigate();
  const [membership] = useAtom(membershipAtom);
  const [token] = useAtom(tokenAtom);

  const handleCompleteChapter = () => {
    if (dialogState === "MODULE_COMPLETED") {
      navigate("/learn");
      return;
    }

    if (!isChapterFree(selectedChapter.chapter + 1) && (membership.membershipName === "basic" || token.role === "guest")) {
      setDialogState("FREE_TRIAL");
      return;
    }

    onCompleteChapter(selectedChapter.chapter + 1);
    setDialogState("HIDDEN");
    setCurrentPage(1);
  };

  const handleSelectChapter = (chapterId: string) => {
    setCurrentPage(1);
    onSelectChapter(chapterId);
  };

  document.body.style.overflow = "auto";

  return (
    <div className={styles.learnDetail}>
      <Modal
        style={{
          overlay: {
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          },
          content: {
            position: "static",
            width: "420px",
            height: "fit-content",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            padding: "32px",
            borderRadius: "8px",
          },
        }}
        className={clsx(styles.learnDetail__modal, styles.modal)}
        isOpen={dialogState !== "HIDDEN"}
      >
        <ShowIf condition={dialogState === "FREE_TRIAL"}>
          <FreeTrial
            kind="learn"
            title="Unlock All Access to Learning Modules - Start Your Free Trial Today!"
            onCloseModal={() => setDialogState("HIDDEN")}
          />
        </ShowIf>
        <ShowIf condition={dialogState !== "FREE_TRIAL"}>
          <span className={styles.modal__title}>{dialogState === "CHAPTER_COMPLETED" ? "Chapter" : "Module"} Completed</span>
          <img className={styles.modal__image} src={CompleteLessonGif} alt="complete lesson" />
          <ShowIf condition={dialogState === "CHAPTER_COMPLETED"}>
            <span className={styles.modal__description}>
              You’re almost there! Just{" "}
              <span className={styles.modal__chapters}>{module.chapters.length - selectedChapter.chapter} more chapters</span> to go to complete this
              module.
            </span>
          </ShowIf>
          <div className={styles.modal__buttons}>
            <button type="button" className={styles.modal__continueButton} onClick={handleCompleteChapter}>
              {dialogState === "CHAPTER_COMPLETED" ? "Continue" : "Complete Module"}
            </button>
            <button type="button" className={styles.modal__backButton} onClick={() => setDialogState("HIDDEN")}>
              Back to Module
            </button>
          </div>
        </ShowIf>
      </Modal>
      <ChapterList onSelectChapter={handleSelectChapter} chapters={module.chapters} moduleTitle={module.title} />
      <ChapterDetail
        selectedChapter={selectedChapter}
        chapterLength={module.chapters.length}
        onCompleteChapter={(moduleCompleted: boolean) => setDialogState(moduleCompleted ? "MODULE_COMPLETED" : "CHAPTER_COMPLETED")}
        onPageChange={onUpdateProgress}
        currentPage={currentPage}
        onChangePage={(increment: number) => setCurrentPage(currentPage + increment)}
      />
    </div>
  );
}
