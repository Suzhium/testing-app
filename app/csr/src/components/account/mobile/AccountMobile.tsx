import { useSearchParams } from "react-router-dom";

import ShowIf from "@/components/show-if";

import AccountSelection from "./AccountSelection";
import { accountComponents } from "./data/account_data";

export default function AccountMobile() {
  const [searchParams] = useSearchParams();
  const section = searchParams.get("section");

  return (
    <div>
      <ShowIf condition={!section}>
        <AccountSelection />
      </ShowIf>
      <ShowIf condition={!!section}>{section && accountComponents[section]}</ShowIf>
    </div>
  );
}
