import type { IMembershipAtom, IMembershipPlaceholderAtom, ISubscriptionAtom } from "@/atoms";
import type { MembershipName } from "@/types";

export type ContentProps = {
  onContinue?: (value: MembershipName) => void;
  onSelect?: (value: MembershipName) => void;
  isContinueDisabled?: boolean;
  toggleFreeTrial: () => void;
  membershipPlaceholder: IMembershipPlaceholderAtom;
  membership: IMembershipAtom;
  subscription: ISubscriptionAtom;
  isLoading: boolean;
  freeTrialAvailable?: boolean;
  onToggleFreeTrial?: () => void;
  freeTrialActivated?: boolean;
};

export interface MembershipCardProps {
  isSelected?: boolean;
  isBasic?: boolean;
  isRecommended?: boolean;
  isCurrent?: boolean;
  name: MembershipName;
  price: string;
  discount: string;
  pillarAccess: string;
  callCredit: string;
  chatPriority: string;
  isDisabled?: boolean;
  freeTrialAvailable?: boolean;
  onToggleFreeTrial?: () => void;
  freeTrialActivated?: boolean;
  onContinue?: (value: MembershipName) => void;
  onSelect?: (value: MembershipName) => void;
  subscription: ISubscriptionAtom;
}
