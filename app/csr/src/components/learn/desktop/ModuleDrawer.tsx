import ProgressBar from "@ramonak/react-progress-bar";
import clsx from "clsx";
import { useAtom } from "jotai";
import { X } from "lucide-react";
import Drawer from "react-modern-drawer";
import { useNavigate } from "react-router-dom";

import ChapterLock from "@/assets/learn/chapter_lock.svg";
import { membershipAtom, tokenAtom } from "@/atoms";
import ShowIf from "@/components/show-if";

import styles from "./ModuleDrawer.module.scss";

interface moduleDetail {
  id: string;
  title: string;
  description: string;
  header_img_url: string;
  status: string;
  is_free: boolean;
  chapters: {
    id: string;
    chapter: number;
    progress: number;
    title: string;
    is_free: boolean;
  }[];
}

interface moduleDrawerProps {
  isOpen: boolean;
  onToggleDrawer: () => void;
  moduleDetail?: moduleDetail;
}

export default function ModuleDrawer({ isOpen, onToggleDrawer, moduleDetail }: moduleDrawerProps) {
  const navigate = useNavigate();
  const [membership] = useAtom(membershipAtom);
  const [token] = useAtom(tokenAtom);
  return (
    <Drawer
      open={isOpen}
      onClose={onToggleDrawer}
      size={680}
      direction="right"
      lockBackgroundScroll={true}
      duration={500}
      style={{
        height: "100%",
        overflowY: "auto",
      }}
    >
      <div className={styles.moduleDrawer__heading}>
        <div className={styles.moduleDrawer__close} onClick={onToggleDrawer}>
          <X />
        </div>
        <img alt={moduleDetail?.title} className={styles.moduleDrawer__thumbnail} src={moduleDetail?.header_img_url} />
      </div>
      <div className={styles.moduleDrawer__content}>
        <div className={styles.moduleDrawer__header}>
          <span>{moduleDetail?.title}</span>
        </div>
        <span className={styles.moduleDrawer__description}>{moduleDetail?.description}</span>
        <button type="button" onClick={() => navigate(`/learn/${moduleDetail?.id}`)} className={styles.moduleDrawer__button}>
          {moduleDetail?.status === "IN_PROGRESS" ? "Continue Reading" : "Start Module"}
        </button>
        <div className={styles.moduleDrawer__chapters}>
          {moduleDetail?.chapters.map((chapter) => (
            <div
              key={chapter.id}
              onClick={() => {
                if (chapter.is_free || (membership.membershipName !== "basic" && token.role !== "guest")) {
                  navigate(`/learn/${moduleDetail?.id}?chapter_id=${chapter.id}`);
                }
              }}
              className={clsx(
                styles.moduleDrawer__chapter,
                styles.chapter,
                !chapter.is_free && (membership.membershipName === "basic" || token.role === "guest") && styles.chapter__locked,
              )}
            >
              <span className={styles.chapter__title}>
                Chapter {chapter.chapter}: {chapter.title}
              </span>
              <div className={styles.chapter__progress}>
                <div className={styles.chapter__lock}>
                  <span>{chapter.progress > 0 ? `${chapter.progress}% completed` : "Not Started"}</span>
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
    </Drawer>
  );
}
