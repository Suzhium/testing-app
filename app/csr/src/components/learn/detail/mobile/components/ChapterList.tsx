import ProgressBar from "@ramonak/react-progress-bar";
import clsx from "clsx";
import { useAtom } from "jotai";
import { ArrowLeft } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import ChapterLock from "@/assets/learn/chapter_lock.svg";
import { membershipAtom, tokenAtom } from "@/atoms";
import ShowIf from "@/components/show-if";
import type { IModule } from "@/models";

import styles from "./ChapterList.module.scss";

interface ModuleDetailProps {
  module: IModule;
  onSelectChapter: (id: string) => void;
}

export default function ChapterList({ module, onSelectChapter }: ModuleDetailProps) {
  const [scroll, setScroll] = useState<boolean>(false);
  const navigate = useNavigate();

  const [membership] = useAtom(membershipAtom);
  const [token] = useAtom(tokenAtom);

  useEffect(() => {
    window.addEventListener("scroll", () => {
      setScroll(window.scrollY > 50);
    });
  }, []);

  const startChapter = () => {
    onSelectChapter(module.chapters.find((chapter) => chapter.chapter === 1)?.id || "");
  };

  return (
    <div className={styles.chapterList}>
      <ShowIf condition={scroll}>
        <div className={clsx(styles.productDetail__scrolledNavbar, styles.scrolledNavbar)}>
          <ArrowLeft className={styles.scrolledNavbar__back} onClick={() => navigate("/learn")} />
        </div>
      </ShowIf>
      <div className={styles.chapterList__header}>
        <div onClick={() => navigate("/learn")} className={styles.chapterList__back}>
          <ArrowLeft />
        </div>
        <img alt={module.title} className={styles.chapterList__image} src={module.header_img_url} />
      </div>
      <div className={styles.chapterList__content}>
        <span className={styles.chapterList__title}>{module.title}</span>
        <span className={styles.chapterList__description}>{module.description}</span>
        <button type="button" onClick={startChapter} className={styles.chapterList__button}>
          {module.status === "IN_PROGRESS" ? "Continue Reading" : "Start Module"}
        </button>
        <div className={styles.chapterList__chapters}>
          {module.chapters.map((chapter) => (
            <div
              key={chapter.id}
              onClick={() => {
                if (chapter.is_free || (membership.membershipName !== "basic" && token.role !== "guest")) {
                  onSelectChapter(chapter.id);
                }
              }}
              className={clsx(
                styles.chapterList__chapter,
                styles.chapter,
                !chapter.is_free && (membership.membershipName === "basic" || token.role === "guest") && styles.chapter__locked,
              )}
            >
              <span className={styles.chapter__title}>
                Chapter {chapter.chapter}: {chapter.title}
              </span>
              <div className={styles.chapter__lock}>
                <span className={styles.chapter__progress}>{chapter.progress > 0 ? `${chapter.progress}% complete` : "Not started"}</span>
                <ShowIf condition={!chapter.is_free && (membership.membershipName === "basic" || token.role === "guest")}>
                  <img src={ChapterLock} alt="lock" />
                </ShowIf>
              </div>

              <ProgressBar completed={chapter.progress} height="4px" isLabelVisible={false} bgColor={"#fe5d33"} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
