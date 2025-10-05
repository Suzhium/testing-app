import type { IMembershipPlaceholderAtom } from "@/atoms";

export interface ContentProps {
  membershipPlaceholder: IMembershipPlaceholderAtom;
  onInputPromoCode?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onCheckCoupon?: () => Promise<void>;
  onContinue?: () => Promise<void>;
  isLoading?: boolean;
  isCheckingCoupon?: boolean;
  isCouponCodeValid?: boolean;
}
