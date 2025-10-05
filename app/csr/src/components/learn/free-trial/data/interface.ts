export interface FreeTrialProps {
  onCloseModal: () => void;
  kind: "learn" | "care";
  title?: string;
  redirectTo?: string;
}
