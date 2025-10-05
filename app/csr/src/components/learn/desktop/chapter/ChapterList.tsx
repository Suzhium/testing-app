import ProgressBar from "@ramonak/react-progress-bar";
import clsx from "clsx";
import { useAtom } from "jotai";
import { ArrowLeft } from "lucide-react";
import { Link, useParams, useSearchParams } from "react-router-dom";

import ChapterLock from "@/assets/learn/chapter_lock.svg";
import { membershipAtom, tokenAtom } from "@/atoms";
import ShowIf from "@/components/show-if";

import styles from "./ChapterList.module.scss";

interface chapterList {
  id: string;
  chapter: number;
  title: string;
  progress: number;
  is_free: boolean;
}

interface chapterListProps {
  chapters: chapterList[];
  moduleTitle: string;
  onSelectChapter: (id: string) => void;
}

export default function ChapterList({ chapters, moduleTitle, onSelectChapter }: chapterListProps) {
  const getProgressLabel = (progress: number) => {
    switch (progress) {
      case 0:
        return "Not Started";
      case 100:
        return "Completed";
      default:
        return `${progress}% completed`;
    }
  };
  const [searchParams, _setSearchParams] = useSearchParams();
  const { id } = useParams();
  const handleSelectChapter = (id: string) => {
    onSelectChapter(id);
  };

  const [membership] = useAtom(membershipAtom);
  const [token] = useAtom(tokenAtom);

  return (
    <div
      className={styles.chapterList}
      style={{
        width: searchParams.get("chapter_id") ? "424px" : "100%",
        transition: "0.3s",
      }}
    >
      <Link to={`/learn?module_id=${id}`}>
        <ArrowLeft className={styles.chapterList__back} />
      </Link>
      <span className={styles.chapterList__title}>{moduleTitle}</span>
      <div className={styles.chapterList__chapters}>
        {chapters.map((chapter) => (
          <div
            key={chapter.id}
            onClick={() => {
              if (chapter.is_free || (membership.membershipName !== "basic" && token.role !== "guest")) {
                handleSelectChapter(chapter.id);
              }
            }}
            className={clsx(
              styles.chapterList__chapter,
              styles.chapter,
              chapter.id === searchParams.get("chapter_id") && styles.chapter__active,
              !chapter.is_free && (membership.membershipName === "basic" || token.role === "guest") && styles.chapter__locked,
            )}
          >
            <span className={styles.chapter__title}>
              Chapter {chapter.chapter}: {chapter.title}
            </span>
            <div className={styles.chapter__progress}>
              <div className={styles.chapter__lock}>
                <span>{chapter.id === searchParams.get("chapter_id") ? "In Progress" : getProgressLabel(chapter.progress)}</span>
                <ShowIf condition={!chapter.is_free && (membership.membershipName === "basic" || token.role === "guest")}>
                  <img src={ChapterLock} alt="lock" />
                </ShowIf>
              </div>

              <ProgressBar completed={chapter.progress} height="4px" isLabelVisible={false} bgColor={"#fe5d33"} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
