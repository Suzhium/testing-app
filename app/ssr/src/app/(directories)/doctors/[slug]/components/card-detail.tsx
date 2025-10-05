import Image from "@/components/image";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { Text } from "@/components/ui/text";
import { enumToCapitalizedWord } from "@/lib/string";
import { cn } from "@/lib/utils";
import { TDoctor } from "@/types/directories-doctors";
import type { FC } from "react";
import BlockExpertise from "./block-expertise";

type CardDetailProps = {
  data: TDoctor;
  className?: string;
};

const CardDetail: FC<CardDetailProps> = ({ data, className }) => {
  const languages = data.languages
    ?.map((lang) => {
      return typeof lang === "string" ? enumToCapitalizedWord(lang) : lang.label;
    })
    .join(", ");

  return (
    <Card className={cn("@container/content p-0 rounded-xl border-none shadow-none", className)}>
      <CardContent className="flex flex-col @[343px]/content:flex-row items-center justify-start gap-6 p-5">
        <div className="flex-none whitespace-nowrap">
          <Image showNoImageIfEmpty src={data.image_url || ""} alt={data.image_alt_text} className="aspect-square size-35 rounded-full" />
        </div>

        <div className="flex-1 flex flex-col items-stretch justify-start gap-3">
          <CardTitle>
            <Text as="h1" variant="h5" className="break-all line-clamp-1" title={data.full_name} aria-label={data.full_name}>
              {data.full_name}
            </Text>
          </CardTitle>

          <div className="flex flex-col items-start justify-start gap-2">
            {data.years_of_experience && (
              <BlockExpertise labelVariant="subtitle" icon="medical_services" label={`${data.years_of_experience} Years of Practice`} />
            )}
            {data.location?.label && <BlockExpertise labelVariant="subtitle" icon="globe_location_pin" label={data.location.label} />}
            {languages && <BlockExpertise labelVariant="subtitle" icon="translate" label={languages} />}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default CardDetail;
