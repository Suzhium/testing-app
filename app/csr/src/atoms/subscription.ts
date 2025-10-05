import { atomWithStorage } from "jotai/utils";

import { atomStorage } from "@/lib/jotai";

export interface ISubscriptionAtom {
  stripe: {
    publishableKey: string;
  };
  prices: {
    id: string;
    currency: string;
    unitAmount: number;
    nickname: string;
    type: string;
    productId: string;
    lookupKey: string;
  }[];
  freeTrialAvailable: boolean;
  freeTrialDuration: number;
  freeTrialExpiryReminderDaysBefore: number;
  isInitialized: boolean;
  free_trial_ended_at: Date | null;
  free_trial_started_at: Date | null;
}

export const subscriptionAtom = atomWithStorage<ISubscriptionAtom>(
  "subscription",
  {
    stripe: {
      publishableKey: "",
    },
    prices: [],
    freeTrialAvailable: false,
    freeTrialDuration: 0,
    freeTrialExpiryReminderDaysBefore: 0,
    free_trial_ended_at: null,
    free_trial_started_at: null,
    isInitialized: false,
  },
  atomStorage<ISubscriptionAtom>("local_storage"),
);
