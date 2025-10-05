import clsx from "clsx";
import { useSearchParams } from "react-router-dom";

import styles from "./AccountSelection.module.scss";
import { sections } from "./data/account_data";

export default function AccountSelection() {
  const [searchParams, setSearchParams] = useSearchParams();

  const openSection = (section: string) => {
    const newSearchParams = new URLSearchParams(searchParams);
    newSearchParams.set("section", section);
    setSearchParams(newSearchParams);
  };

  return (
    <div className={styles.accountSelection}>
      <span className={styles.accountSelection__title}>Account</span>
      <div className={styles.accountSelection__sections}>
        {sections.map((section) => (
          <div key={section.title} onClick={() => openSection(section.link)} className={clsx(styles.accountSelection__section, styles.section)}>
            <img className={styles.section__image} src={section.icon} alt={section.title} />
            <span className={styles.section__title}>{section.title}</span>
            <span className={styles.section__description}>{section.description}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
