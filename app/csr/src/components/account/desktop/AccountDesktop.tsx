import { useSearchParams } from "react-router-dom";

import ShowIf from "@/components/show-if";

import styles from "./Account.module.scss";
import AccountSelection from "./AccountSelection";
import AccountTab from "./AccountTab";
import { accountComponents } from "./data/account_data";

export default function AccountDesktop() {
  const [searchParams] = useSearchParams();
  const section = searchParams.get("section");

  return (
    <div className={styles.account}>
      <ShowIf condition={!section}>
        <AccountSelection />
      </ShowIf>
      <ShowIf condition={!!section}>
        <div className={styles.account__content}>
          <AccountTab />
          <div className={styles.account__section}>{section && accountComponents[section]}</div>
        </div>
      </ShowIf>
    </div>
  );
}
