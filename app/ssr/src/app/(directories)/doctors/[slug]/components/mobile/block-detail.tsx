import { Text } from "@/components/ui/text";
import { enumToCapitalizedWord } from "@/lib/string";
import { TDoctor } from "@/types/directories-doctors";
import type { FC } from "react";
import BlockExpertise from "../block-expertise";

type BlockDetailProps = {
  data: TDoctor;
};

const BlockDetail: FC<BlockDetailProps> = ({ data }) => {
  const languages = data.languages
    ?.map((lang) => {
      return typeof lang === "string" ? enumToCapitalizedWord(lang) : lang.label;
    })
    .join(", ");

  return (
    <div className="space-y-2">
      <Text variant="h6" className="break-all line-clamp-1" title={data.full_name} aria-label={data.full_name}>
        {data.full_name}
      </Text>

      <div className="flex flex-col items-start justify-start gap-2">
        {data.years_of_experience && (
          <BlockExpertise labelVariant="subtitle" icon="medical_services" label={`${data.years_of_experience} Years of Practice`} />
        )}
        {data.location && <BlockExpertise labelVariant="subtitle" icon="globe_location_pin" label={data.location.label} />}
        {languages && <BlockExpertise labelVariant="subtitle" icon="translate" label={languages} />}
      </div>
    </div>
  );
};

export default BlockDetail;
