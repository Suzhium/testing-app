import clsx from "clsx";
import { useAtom } from "jotai";
import { ChevronRight } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { type ModuleListType, membershipAtom } from "@/atoms";
import MembershipDialog from "@/components/membership/dialog/MembershipDialog";
import ShowIf from "@/components/show-if";

import styles from "./ModuleList.module.scss";

interface ModuleListProps {
  modules: ModuleListType;
  moduleTitle: string;
}

const moduleLabels: { [key: string]: string } = {
  IN_PROGRESS: "Continue Learning",
  MENS_HEALTH: `Men's Health`,
  FEMALE_WELLNESS_HORMONAL_HEALTH: "Female Wellness & Hormonal Health",
  FERTILITY_FAMILY_PLANNING: "Fertility Health & Family Planning",
  PREGNANCY_PARENTING: "Pregnancy & Parenting",
  MENOPAUSE: "Menopause",
};
export default function ModuleList({ modules, moduleTitle }: ModuleListProps) {
  const navigate = useNavigate();
  const [membership] = useAtom(membershipAtom);
  const [showDialog, setShowDialog] = useState<boolean>(false);
  const handleOpenModule = (id: string, isFree: boolean) => {
    if (membership.membershipName === "basic" && !isFree) {
      setShowDialog(true);
      return;
    }
    navigate(`/learn/${id}`);
  };
  return (
    <ShowIf condition={modules && modules.length > 0}>
      {showDialog && <MembershipDialog isOpen={showDialog} onCloseDialog={() => setShowDialog(false)} />}
      <div className={styles.moduleList}>
        <div className={styles.moduleList__header}>
          <span>{moduleLabels[moduleTitle]}</span>
          <Link to={`/learn/pillar/${moduleTitle}`}>
            <ChevronRight />
          </Link>
        </div>
        <div className={styles.moduleList__slides}>
          {modules.map((module) => (
            <div
              key={module.title}
              onClick={() => handleOpenModule(module.id, module.is_free)}
              className={clsx(styles.moduleList__module, styles.module)}
            >
              <img alt={`${module.title} thumbnail`} className={styles.module__image} src={module.header_img_url} />
              <span className={styles.module__title}>{module.title}</span>
            </div>
          ))}
          <Link to={`/learn/pillar/${moduleTitle}`}>
            <div className={styles.moduleList__seeAll}>
              <span>See all</span>
              <ChevronRight />
            </div>
          </Link>
        </div>
      </div>
    </ShowIf>
  );
}
