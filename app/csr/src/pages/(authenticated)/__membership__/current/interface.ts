import type { Stripe, StripeElements } from "@stripe/stripe-js";
import type { ChangeEventHandler, Dispatch, SetStateAction } from "react";
import type { NavigateFunction } from "react-router-dom";

import type { IMembershipAtom, IMembershipPlaceholderAtom, IPaymentMethodAtom, ISubscriptionAtom } from "@/atoms";
import type { IUserGetMembershipResumptionResponse, IUserGetPausedMembershipResponseSchema } from "@/models";

export interface MembershipCancellationPlaceholder {
  reasons: string[];
  feedback: string;
}

export interface ContentProps {
  navigate: NavigateFunction;
  membershipPlaceholder: IMembershipPlaceholderAtom;
  membership: IMembershipAtom;
  showCancellationModal: boolean;
  setShowCancellationModal: (show: boolean) => void;
  cancellationModalPage: number;
  setCancellationModalPage: (page: number) => void;
  showReactivationModal: boolean;
  setShowReactivationModal: (show: boolean) => void;
  showAddPaymentMethodModal: boolean;
  setShowAddPaymentMethodModal: (show: boolean) => void;
  isLoading: boolean;
  handleCancelPlan: () => Promise<void>;
  handleReactivatePlan: () => Promise<void>;
  membershipCancellationPlaceholder: MembershipCancellationPlaceholder;
  setMembershipCancellationPlaceholder: Dispatch<SetStateAction<MembershipCancellationPlaceholder>>;
  handleToggleReason: (reason: string) => void;
  handleCloseCancellationModal: () => void;
  message?: string;
  handleInputFeedback: ChangeEventHandler<HTMLTextAreaElement>;
  paymentMethod: IPaymentMethodAtom;
  handleShowAddPaymentMethodModal: () => Promise<void>;
  stripePromise: Promise<Stripe | null> | null;
  handleAddCard: (stripe: Stripe | null, elements: StripeElements | null) => (event: React.FormEvent<HTMLFormElement>) => Promise<void>;
  handleResumeMembership: () => Promise<void>;
  pausedMembership?: IUserGetPausedMembershipResponseSchema;
  membershipResumptionPreference?: IUserGetMembershipResumptionResponse;
  toggleUserMembershipResumptionPreference: () => Promise<void>;
  remainingMembershipDays: number;
  subscription: ISubscriptionAtom;
}
