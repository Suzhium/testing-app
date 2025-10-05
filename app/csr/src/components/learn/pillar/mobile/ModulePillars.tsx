import clsx from "clsx";
import { useAtom } from "jotai";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { membershipAtom } from "@/atoms";
import MembershipDialog from "@/components/membership/dialog/MembershipDialog";

import type { ModulePillarsProps } from "../interface";
import styles from "./ModulePillars.module.scss";

export default function ModulePillars({ title, modules }: ModulePillarsProps) {
  const [showDialog, setShowDialog] = useState<boolean>(false);
  const [membership] = useAtom(membershipAtom);

  const navigate = useNavigate();

  const handleOpenModule = (id: string, isFree: boolean) => {
    if (membership.membershipName === "basic" && !isFree) {
      setShowDialog(true);
      return;
    }
    navigate(`/learn/${id}`);
  };
  return (
    <div className={styles.modulePillars}>
      {showDialog && <MembershipDialog isOpen={showDialog} onCloseDialog={() => setShowDialog(false)} />}
      <div className={styles.modulePillars__header}>
        <Link to={"/learn"}>
          <ArrowLeft />
        </Link>
        <span>{title}</span>
      </div>
      <span className={styles.modulePillars__length}>{modules.length} modules</span>
      <div className={styles.modulePillars__modules}>
        {modules.map((module) => (
          <div
            onClick={() => handleOpenModule(module.id, module.is_free)}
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
