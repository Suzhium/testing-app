import { Text } from "@/components/ui/text";
import { getStatusLabel } from "@/lib/learn";
import { cn } from "@/lib/utils";
import { TLearnStatus } from "@/types/learn";
import type { FC } from "react";

type BadgeStatusProps = {
  status: TLearnStatus;
};

const BadgeStatus: FC<BadgeStatusProps> = ({ status }) => {
  const label = getStatusLabel(status);
  let className: string;

  switch (status) {
    case "IN_PROGRESS":
      className = "bg-primary-p500 text-white";
      break;

    case "COMPLETED":
      className = "bg-background-bgn50 text-neutral-n700";
      break;

    default:
      className = "bg-primary-p100 text-neutral-n800";
      break;
  }

  return (
    <Text variant="body2" className={cn("rounded px-2 py-0.5 desktop:px-1.5 desktop:py-1 font-medium", className)}>
      {label}
    </Text>
  );
};

export default BadgeStatus;
