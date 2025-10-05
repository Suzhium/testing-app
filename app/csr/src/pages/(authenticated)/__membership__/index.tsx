import { useAtom } from "jotai";
import { useNavigate } from "react-router-dom";

import { membershipAtom } from "@/atoms";
import { Async } from "@/components/async";
import { MembershipName } from "@/types";

export const Component = () => {
  const navigate = useNavigate();

  const [membership] = useAtom(membershipAtom);

  const init = () => {
    if (!membership || (membership.membershipName === MembershipName.BASIC && !membership.pausedMembership)) {
      return navigate("/membership/upgrade", {
        replace: true,
      });
    }

    return navigate("/membership/current", {
      replace: true,
    });
  };

  return <Async request={init} />;
};
