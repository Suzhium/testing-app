import { Text } from "@/components/ui/text";
import { TClinic } from "@/types/directories-clinics";
import type { FC } from "react";
import BlockExpertise from "../block-expertise";

type BlockDetailProps = {
  data: TClinic;
};

const BlockDetail: FC<BlockDetailProps> = ({ data }) => {
  return (
    <div className="space-y-2">
      <Text variant="h6" className="break-all line-clamp-1" title={data.full_name} aria-label={data.full_name}>
        {data.full_name}
      </Text>

      <div className="flex flex-col items-start justify-start gap-2">
        {data.location && <BlockExpertise labelVariant="subtitle" icon="globe_location_pin" label={data.location.label} />}
      </div>
    </div>
  );
};

export default BlockDetail;
