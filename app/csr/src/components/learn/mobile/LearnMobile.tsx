import { ArrowLeft } from "lucide-react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import type { Modules, moduleCategories } from "@/atoms";

import { PATH_HOME } from "@/constants";
import styles from "./Learn.module.scss";
import ModuleList from "./ModuleList";

interface LearnProps {
  modules: Modules;
}

export const moduleList: moduleCategories[] = [
  "IN_PROGRESS",
  "FERTILITY_FAMILY_PLANNING",
  "MENOPAUSE",
  "MENS_HEALTH",
  "FEMALE_WELLNESS_HORMONAL_HEALTH",
  "PREGNANCY_PARENTING",
];

export default function LearnMobile({ modules }: LearnProps) {
  const navigate = useNavigate();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  }, []);
  return (
    <div className={styles.learn}>
      <div className={styles.learn__header}>
        <div className={styles.learn__subHeading}>
          <ArrowLeft onClick={() => navigate(PATH_HOME)} />
          <span>Learn</span>
        </div>
      </div>
      <div className={styles.learn__modules}>
        {moduleList.map((module) => (
          <ModuleList key={module} moduleTitle={module} modules={modules[module] || []} />
        ))}
      </div>
    </div>
  );
}
