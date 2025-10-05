import clsx from "clsx";
import { useAtom } from "jotai";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

import { membershipAtom } from "@/atoms";
import MembershipDialog from "@/components/membership/dialog/MembershipDialog";
import { useGetModuleDetail } from "@/query/module/module-detail";

import { ModuleDrawer } from "../../desktop";
import type { ModulePillarsProps } from "../interface";
import styles from "./ModulePillars.module.scss";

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

export default function ModulePillars({ title, modules }: ModulePillarsProps) {
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);
  const [showDialog, setShowDialog] = useState<boolean>(false);
  const [moduleDetail, setModuleDetail] = useState<moduleDetail>({
    id: "",
    title: "",
    description: "",
    header_img_url: "",
    status: "",
    is_free: false,
    chapters: [
      {
        id: "",
        chapter: 0,
        progress: 0,
        title: "",
        is_free: false,
      },
    ],
  });

  const [membership] = useAtom(membershipAtom);

  const getModuleDetail = useGetModuleDetail();

  const handleOpenDetail = async (id: string, isFree: boolean) => {
    if (membership.membershipName === "basic" && !isFree) {
      setShowDialog(true);
      return;
    }
    getModuleDetail.mutateAsync({ id: id }).then((response) => setModuleDetail(response.data));
    setIsDrawerOpen(true);
  };

  const handleCloseDrawer = () => {
    setModuleDetail({
      id: "",
      title: "",
      description: "",
      header_img_url: "",
      status: "",
      is_free: false,
      chapters: [
        {
          id: "",
          chapter: 0,
          progress: 0,
          title: "",
          is_free: false,
        },
      ],
    });
    setIsDrawerOpen(false);
  };

  return (
    <div className={styles.modulePillars}>
      {showDialog && <MembershipDialog isOpen={showDialog} onCloseDialog={() => setShowDialog(false)} />}
      <ModuleDrawer isOpen={isDrawerOpen} moduleDetail={moduleDetail} onToggleDrawer={handleCloseDrawer} />
      <div className={styles.modulePillars__header}>
        <Link to={"/learn"}>
          <ArrowLeft />
        </Link>
        <span className={styles.modulePillars__title}>{title}</span>
      </div>
      <span className={styles.modulePillars__length}>{modules.length} modules found</span>
      <div className={styles.modulePillars__modules}>
        {modules.map((module) => (
          <div
            onClick={() => handleOpenDetail(module.id, module.is_free)}
            className={clsx(styles.modulePillars__module, styles.module)}
            key={module.id}
          >
            <img className={styles.module__image} alt={module.title} src={module.header_img_url} />
            <span className={styles.module__title}>{module.title}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
