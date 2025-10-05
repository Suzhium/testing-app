import clsx from "clsx";
import { useAtom } from "jotai";
import { ChevronRight } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "sonner";

import LogoutIcon from "@/assets/account/logout.svg";
import { tokenAtom } from "@/atoms";
import { useGuestLogin } from "@/hooks/use-guest-login";
import { clearAllStorage } from "@/lib/jotai";
import { chatSearch } from "@/providers/chat-search-provider";
import { useUserLogoutMutation } from "@/query";

import { PATH_HOME } from "@/constants";
import styles from "./AccountSelection.module.scss";
import { account_sections, membership__sections } from "./data/account_data";

export default function AccountSelection() {
  // Hooks
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const [, setToken] = useAtom(tokenAtom);

  // Query
  const logoutMutation = useUserLogoutMutation();
  const guestLogin = useGuestLogin();

  // Functions
  const openSection = (section: string) => {
    const newSearchParams = new URLSearchParams(searchParams);
    newSearchParams.set("section", section);
    setSearchParams(newSearchParams);
  };

  const handleLogout = async () => {
    try {
      await logoutMutation.mutateAsync();
    } catch {}

    clearAllStorage();
    chatSearch.clear();

    setToken((prev) => ({ ...prev, role: "guest" }));

    await guestLogin();

    toast.success("Logout successful", {
      style: {
        background: "white",
        border: "none",
      },
    });

    window.location.replace(PATH_HOME);
  };

  return (
    <div className={styles.accountSelection}>
      <span className={styles.accountSelection__title}>Account</span>
      <div className={styles.accountSelection__sections}>
        {account_sections.map((section) => (
          <div key={section.title} onClick={() => openSection(section.link)} className={clsx(styles.accountSelection__section, styles.section)}>
            <img className={styles.section__image} src={section.icon} alt={section.title} />
            <span className={styles.section__title}>{section.title}</span>
            <ChevronRight className={styles.section__chevron} />
          </div>
        ))}
      </div>
      <div className={styles.accountSelection__sections}>
        {membership__sections.map((section) => {
          if (section.external) {
            return (
              <a key={section.title} href={section.link} className={clsx(styles.accountSelection__section, styles.section)}>
                <img className={styles.section__image} src={section.icon} alt={section.title} />
                <span className={styles.section__title}>{section.title}</span>
                <ChevronRight className={styles.section__chevron} />
              </a>
            );
          }

          return (
            <div key={section.title} onClick={() => navigate(section.link)} className={clsx(styles.accountSelection__section, styles.section)}>
              <img className={styles.section__image} src={section.icon} alt={section.title} />
              <span className={styles.section__title}>{section.title}</span>
              <ChevronRight className={styles.section__chevron} />
            </div>
          );
        })}
      </div>

      <div className={styles.accountSelection__sections}>
        <div key={"log-out"} onClick={handleLogout} className={clsx(styles.accountSelection__section, styles.section)}>
          <img className={styles.section__image} src={LogoutIcon} alt="logout" />
          <span className={styles.section__title_red}>Log Out</span>
        </div>
      </div>
    </div>
  );
}
