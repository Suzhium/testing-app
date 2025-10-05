import { AdaptiveContent } from "@/components/adaptive-content";
import type { FC } from "react";
import AccountDesktopPage from "./components/account-desktop";
import AccountMobilePage from "./components/account-mobile";

type AccountPageProps = {
  searchParams: Promise<{ [section: string]: string | undefined }>; // Define the type for query params
};

const AccountPage: FC<AccountPageProps> = async (props) => {
  const searchParams = await props.searchParams; // Resolve the promise
  const section = searchParams.section || "";

  return (
    <>
      <AdaptiveContent desktop={<AccountDesktopPage />} mobile={<AccountMobilePage section={section} />} />
    </>
  );
};

export default AccountPage;
