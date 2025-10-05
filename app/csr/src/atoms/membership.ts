import { atomWithStorage } from "jotai/utils";

import { atomStorage } from "@/lib/jotai";
import type { CardBrand, MembershipName } from "@/types";

export interface IAdditionalPermission {
  permission: string;
  type: string;
  value: string;
}

export interface PausedMembership {
  id: string;
  userId: string;
  membershipName: string;
  startedAt: string;
  endedAt: string;
  pausedAt: string;
  isActive: boolean;
}

export interface IMembershipAtom {
  membershipName: MembershipName | null;
  additionalPermissions: IAdditionalPermission[];
  permissions: IAdditionalPermission[];
  permission_usages: IAdditionalPermission[];
  paymentMethodId: string | null;
  paymentMethodBrand: CardBrand | null;
  paymentMethodLastDigits: string | null;
  subscriptionId: string | null;
  startDate: Date | null;
  endDate: Date | null;
  cancelDate: Date | null;
  pausedMembership: PausedMembership | null;
  isInitialized: boolean;
  isFreeTrial: boolean;
  workspace_entitlement?: {
    care: {
      max_free_calls: number;
      current_usage_max_free_calls: number;
    };
  };
}

export const membershipAtom = atomWithStorage<IMembershipAtom>(
  "membership",
  {
    membershipName: null,
    additionalPermissions: [],
    permissions: [],
    permission_usages: [],
    paymentMethodId: null,
    paymentMethodBrand: null,
    paymentMethodLastDigits: null,
    subscriptionId: null,
    startDate: null,
    endDate: null,
    cancelDate: null,
    pausedMembership: null,
    isInitialized: false,
    isFreeTrial: false,
  },
  atomStorage<IMembershipAtom>("local_storage"),
);
