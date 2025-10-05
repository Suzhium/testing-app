import { atomWithStorage } from "jotai/utils";

export interface IUpgradeCorporatePlaceholderAtom {
  email: string | null;
  otp: string | null;
  credentialId: string | null;
}

export const upgradeCorporatePlaceholderAtom = atomWithStorage<IUpgradeCorporatePlaceholderAtom>("upgrade-corporate-placeholder", {
  email: null,
  otp: null,
  credentialId: null,
});
