import type { IUpgradeCorporatePlaceholderAtom } from "@/atoms";

export enum CheckingStep {
  EMAIL_CHECKING = "EMAIL_CHECKING",
  LOADING = "LOADING",
  VERIFY_EMAIL = "VERIFY_EMAIL",
  USER_CONFIRMATION = "USER_CONFIRMATION",
  WRONG_EMAIL = "WRONG_EMAIL",
  UPGRADED = "UPGRADED",
}

export interface ContentProps {
  step: CheckingStep;
  upgradeCorporatePlaceholder: IUpgradeCorporatePlaceholderAtom;
  onOtpInput: (otp: string) => void;
  resendTimerCount: number;
  handleSubmitEmail: (email?: string | null, showLoading?: boolean) => Promise<void>;
  verifyOtp: (otp: string) => Promise<void>;
  isLoading: boolean;
  handleUpgradeToCorporate: () => Promise<void>;
  handleCancelUpgrade: () => void;
  goBackToUpgradePage: () => void;
  goBackToInitialPage: () => void;
  errorMessage: string;
}
