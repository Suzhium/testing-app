"use client";

import { useApiGetUserMembership } from "@/api/user/membership";
import Spin from "@/components/spin";
import { type FC } from "react";
import PageWithMembership from "./components/page-with-membership";
import PageWithoutMembership from "./components/page-without-membership";

type MembershipPageProps = {};

const MembershipPage: FC<MembershipPageProps> = () => {
  const { data, isFetching } = useApiGetUserMembership({});

  if (isFetching) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Spin />
      </div>
    );
  }

  if (data?.data.membership_name === "CORPORATE") return <PageWithMembership />;
  return <PageWithoutMembership />;
};

export default MembershipPage;
