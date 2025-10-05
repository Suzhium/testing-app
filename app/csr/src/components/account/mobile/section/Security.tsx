import clsx from "clsx";
import { ArrowLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
// import { useSearchParams } from "react-router-dom";

import lock from "@/assets/account/lock.svg";
import trash from "@/assets/account/trash_red.svg";
import ShowIf from "@/components/show-if";

import { env } from "@env";
import styles from "./Security.module.scss";
import ChangePassword from "./security/ChangePassword";
import DeleteAccount from "./security/DeleteAccount";

type modalStates = "CHANGE_PASSWORD" | "DELETE_ACCOUNT" | "HIDDEN";

interface sectionType {
  icon: string;
  title: string;
  action: modalStates;
}

const sections: sectionType[] = [
  {
    icon: lock,
    title: "Change Password",
    action: "CHANGE_PASSWORD",
  },
  {
    icon: trash,
    title: "Delete Account",
    action: "DELETE_ACCOUNT",
  },
];

export default function Security() {
  const [modalState, setModalState] = useState<modalStates>("HIDDEN");
  // const [searchParams, setSearchParams] = useSearchParams();

  const closeSection = () => {
    // const newSearchParams = new URLSearchParams(searchParams);
    // newSearchParams.set("section", "");
    // setSearchParams(newSearchParams);

    window.location.replace(`${env.VITE_SSR_URL}/accounts?section=account_settings`);
  };

  return (
    <div className={styles.security}>
      <ShowIf condition={modalState === "HIDDEN"}>
        <div className={styles.security__menu}>
          <div className={styles.security__header}>
            <ArrowLeft onClick={closeSection} />
            <span>Password and Security</span>
          </div>
          <div className={styles.security__sections}>
            {sections.map((section) => (
              <div key={section.title} onClick={() => setModalState(section.action)} className={clsx(styles.security__section, styles.section)}>
                <img className={styles.section__image} src={section.icon} alt={section.title} />
                <span className={clsx(styles.section__title, section.action === "DELETE_ACCOUNT" && styles.section__delete)}>{section.title}</span>
                <ChevronRight />
              </div>
            ))}
          </div>
        </div>
      </ShowIf>
      <ShowIf condition={modalState === "CHANGE_PASSWORD"}>
        <ChangePassword onCloseModal={() => setModalState("HIDDEN")} />
      </ShowIf>
      <ShowIf condition={modalState === "DELETE_ACCOUNT"}>
        <DeleteAccount onCloseModal={() => setModalState("HIDDEN")} />
      </ShowIf>
    </div>
  );
}
