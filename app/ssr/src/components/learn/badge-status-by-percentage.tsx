import { TLearnStatus } from "@/types/learn";
import BadgeStatus from "./badge-status";

const BadgeStatusByPercentage = ({ percentage }: { percentage: number }) => {
  let status: TLearnStatus;

  if (percentage === 100) {
    status = "COMPLETED";
  } else if (percentage > 0) {
    status = "IN_PROGRESS";
  } else {
    status = "NOT_STARTED";
  }

  return <BadgeStatus status={status} />;
};

export default BadgeStatusByPercentage;
