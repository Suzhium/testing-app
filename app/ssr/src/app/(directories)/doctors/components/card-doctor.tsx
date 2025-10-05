import Image from "@/components/image";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { Text } from "@/components/ui/text";
import { enumToCapitalizedWord } from "@/lib/string";
import { TDoctor } from "@/types/directories-doctors";
import Link from "next/link";
import type { FC } from "react";
import BlockExpertise from "./block-expertise";

type CardDoctorProps = {
  data: TDoctor;
};

const CardDoctor: FC<CardDoctorProps> = ({ data }) => {
  if (!data) return null;

  const languages = data.languages
    ?.map((lang) => {
      return typeof lang === "string" ? enumToCapitalizedWord(lang) : lang.label;
    })
    .join(", ");

  return (
    <Link href={`/doctors/${data.slug}`} className="block">
      <Card className="@container/content p-0 rounded-xl bg-neutral-n200 border-none shadow-none min-w-[343px] md:min-w-auto">
        <CardContent className="flex flex-col @[343px]/content:flex-row items-stretch justify-start gap-3 p-4">
          <div className="flex-none whitespace-nowrap">
            <Image showNoImageIfEmpty src={data.image_url || ""} alt={data.image_alt_text} className="aspect-square size-23.75 md:size-24" />
          </div>

          <div className="flex-1 flex flex-col items-stretch justify-start gap-1 md:gap-1.5">
            <Text asChild variant="body" className="font-semibold break-all line-clamp-1" title={data.full_name} aria-label={data.full_name}>
              <CardTitle>{data.full_name}</CardTitle>
            </Text>

            <div className="flex flex-col items-start justify-start gap-1">
              {data.years_of_experience && <BlockExpertise icon="medical_services" label={`${data.years_of_experience} Years of Practice`} />}
              {data.location?.label && <BlockExpertise icon="globe_location_pin" label={data.location.label} />}
              {languages && <BlockExpertise icon="translate" label={languages} />}
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};
export default CardDoctor;
