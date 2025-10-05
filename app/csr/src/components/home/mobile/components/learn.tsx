import clsx from "clsx";
import { useAtom } from "jotai";
import { ChevronRight } from "lucide-react";
import type React from "react";
import { useState } from "react";

import { membershipAtom, type moduleCategories } from "@/atoms";
import { moduleList } from "@/components/learn/mobile/LearnMobile";
import MembershipDialog from "@/components/membership/dialog/MembershipDialog";

import type { HomeProps } from "../../interface";
import styles from "./learn.module.scss";

const Learn: React.FC<HomeProps> = (props) => {
  const {
    navigate,
    user,
    module: { modules },
  } = props;

  let userInterest =
    !user.interests.length || user.interests[0] === "FEMALE_WELLNESS_HORMONAL_HEALTH" ? "FERTILITY_FAMILY_PLANNING" : user.interests[0];

  if (!moduleList.includes(userInterest as moduleCategories)) {
    userInterest = "FERTILITY_FAMILY_PLANNING";
  }

  const moduleCategory = modules.IN_PROGRESS?.length && modules.IN_PROGRESS.length >= 5 ? "IN_PROGRESS" : userInterest;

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
    <div className={styles.learn}>
      {showDialog && <MembershipDialog isOpen={showDialog} onCloseDialog={() => setShowDialog(false)} />}
      <div className={styles.learn__title}>
        <span>Learn</span>
        <ChevronRight onClick={() => navigate("/learn")} />
      </div>
      <div className={styles.learn__modules}>
        <div className={styles.space_ml_1} />
        {modules[moduleCategory as moduleCategories]?.map((module) => (
          <div
            onClickCapture={() => handleOpenModule(module.id, module.is_free)}
            key={module.id}
            className={clsx(styles.learn__module, styles.module)}
          >
            <img alt={`${module.title} thumbnail`} className={styles.module__image} src={module.header_img_url} />
            <span className={styles.module__text}>{module.title}</span>
          </div>
        ))}
        <div className={styles.space_ml_1} />
      </div>
    </div>
  );
};

export default Learn;
