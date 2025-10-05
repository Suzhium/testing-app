import clsx from "clsx";
import { useSearchParams } from "react-router-dom";

import styles from "./AccountTab.module.scss";
import { sections } from "./data/account_data";

export default function AccountTab() {
  const [searchParams, setSearchParams] = useSearchParams();
  const openSection = (section: string) => {
    const newSearchParams = new URLSearchParams(searchParams);
    newSearchParams.set("section", section);
    setSearchParams(newSearchParams);
  };

  return (
    <div className={styles.accountTab}>
      <span className={styles.accountTab__header}>Account</span>
      {sections.map((section) => (
        <div
          key={section.title}
          onClick={() => openSection(section.link)}
          className={clsx(styles.accountTab__tab, searchParams.get("section") === section.link && styles.accountTab__active)}
        >
          <img className={styles.accountTab__image} alt={section.title} src={section.icon} />
          <span className={styles.accountTab__title}>{section.title}</span>
        </div>
      ))}
    </div>
  );
}
