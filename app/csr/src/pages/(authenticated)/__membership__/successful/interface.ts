import type { NavigateFunction } from "react-router-dom";

import type { IMembershipAtom, IMembershipPlaceholderAtom, IUserAtom } from "@/atoms";

export interface ContentProps {
  membershipPlaceholder: IMembershipPlaceholderAtom;
  setMembershipPlaceholder: (value: IMembershipPlaceholderAtom) => void;
  membership: IMembershipAtom;
  user: IUserAtom;
  isFreeTrial: boolean;
  navigate: NavigateFunction;
}
