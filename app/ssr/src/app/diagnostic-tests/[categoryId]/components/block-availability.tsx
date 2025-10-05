import { Text } from "@/components/ui/text";
import type { FC } from "react";

type BlockAvailabilityProps = {};

const BlockAvailability: FC<BlockAvailabilityProps> = () => {
  return (
    <div className="bg-secondary-s200 rounded-full px-3 py-1">
      <Text variant="body" className="font-semibold">
        Only Available in Singapore
      </Text>
    </div>
  );
};

export default BlockAvailability;
