import { kebabCase } from "lodash-es";
import Link from "next/link";
import type { FC } from "react";

import Image from "@/components/image";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { Text } from "@/components/ui/text";
import { TClinic } from "@/types/directories-clinics";

import BlockExpertise from "./block-expertise";

type CardClinicProps = {
  data: TClinic;
};

const CardClinic: FC<CardClinicProps> = ({ data }) => {
  if (!data) return null;
  const address = [data.address.address, data.address.postal_code, data.address.country].filter(Boolean).join(", ");
  const treatments = data?.treatments?.map((t) => t.label).join(", ");

  const country = kebabCase(data.location?.country || "country");
  const city = kebabCase(data.location?.city || "city");

  return (
    <Link href={`/clinics/${country}/${city}/${data.slug}`} className="block">
      <Card className="p-0 rounded-xl bg-neutral-n200 border-none shadow-none min-w-[343px] md:min-w-auto h-full">
        <CardContent className="flex flex-col items-stretch justify-start gap-3 p-4">
          <div className="flex-none whitespace-nowrap">
            <Image showNoImageIfEmpty src={data.image_url || ""} alt={data.image_alt_text} className="aspect-4/3 w-full h-[208px]" />
          </div>

          <div className="flex-1 flex flex-col items-stretch justify-start gap-1 md:gap-1.5">
            <Text asChild variant="body" className="font-semibold break-all line-clamp-1" title={data.full_name} aria-label={data.full_name}>
              <CardTitle>{data.full_name}</CardTitle>
            </Text>

            <div className="flex flex-col items-start justify-start gap-1">
              {data.location && <BlockExpertise icon="globe_location_pin" label={data.location?.label} />}
              {address && <BlockExpertise icon="location_on" label={address} />}
              {treatments && <BlockExpertise icon="admin_meds" label={treatments} />}
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};
export default CardClinic;
