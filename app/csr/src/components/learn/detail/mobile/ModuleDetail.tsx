import { useAtom } from "jotai";
import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import { membershipAtom, tokenAtom } from "@/atoms";
import ShowIf from "@/components/show-if";

import type { IChapter, IModule } from "@/models";
import FreeTrial from "../../free-trial/mobile/FreeTrial";
import type { dialogStateTypes } from "../types";
import styles from "./ModuleDetail.module.scss";
import ChapterDetail from "./components/ChapterDetail";
import ChapterList from "./components/ChapterList";
import CompletionDialog from "./components/CompletionDialog";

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
  const [searchParams] = useSearchParams();
  const [dialogState, setDialogState] = useState<dialogStateTypes>("HIDDEN");
  const navigate = useNavigate();
  const [membership] = useAtom(membershipAtom);
  const [token] = useAtom(tokenAtom);
  const handleCompleteChapter = () => {
    if (!isChapterFree(selectedChapter.chapter + 1) && (membership.membershipName === "basic" || token.role === "guest")) {
      setDialogState("FREE_TRIAL");
      return;
    }
    if (dialogState === "CHAPTER_COMPLETED") {
      onCompleteChapter(selectedChapter.chapter + 1);
      setDialogState("HIDDEN");
      return;
    }
    navigate("/learn");
  };
  return (
    <div className={styles.moduleDetail}>
      <ShowIf condition={dialogState !== "HIDDEN" && dialogState !== "FREE_TRIAL"}>
        <CompletionDialog
          chaptersLeft={module.chapters.length - selectedChapter.chapter}
          currentState={dialogState}
          closeDialog={() => setDialogState("HIDDEN")}
          onCompleteChapter={handleCompleteChapter}
        />
      </ShowIf>
      <ShowIf condition={dialogState === "FREE_TRIAL"}>
        <div className={styles.moduleDetail__overlay} />
        <FreeTrial
          kind="learn"
          title="Unlock All Access to Learning Modules - Start Your Free Trial Today!"
          onCloseModal={() => setDialogState("HIDDEN")}
        />
      </ShowIf>
      <ShowIf condition={dialogState === "HIDDEN" || dialogState === "FREE_TRIAL"}>
        <ShowIf condition={!searchParams.get("chapter_id")}>
          <ChapterList module={module} onSelectChapter={onSelectChapter} />
        </ShowIf>
        <ShowIf condition={!!searchParams.get("chapter_id")}>
          <ChapterDetail
            selectedChapter={selectedChapter}
            onCompleteChapter={(moduleCompleted: boolean) => setDialogState(moduleCompleted ? "MODULE_COMPLETED" : "CHAPTER_COMPLETED")}
            chapterLength={module.chapters.length}
            onPageChange={onUpdateProgress}
          />
        </ShowIf>
      </ShowIf>
    </div>
  );
}
