import Image from "@/components/image";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";
import { TClinic } from "@/types/directories-clinics";
import type { FC } from "react";
import BlockExpertise from "./block-expertise";

type CardDetailProps = {
  data: TClinic;
  className?: string;
};

const CardDetail: FC<CardDetailProps> = ({ data, className }) => {
  return (
    <>
      {data.image_url && (
        <div className="flex-none whitespace-nowrap">
          <Image src={data.image_url || ""} alt={data.image_alt_text} className="aspect-4/3 w-full max-h-[552px]" />
        </div>
      )}

      <Card className={cn("p-0 rounded-xl border-none shadow-none", className)}>
        <CardContent className="p-5">
          <div className="flex-1 flex flex-col items-stretch justify-start gap-3">
            <CardTitle>
              <Text as="h1" variant="h5" className="break-all line-clamp-1" title={data.full_name} aria-label={data.full_name}>
                {data.full_name}
              </Text>
            </CardTitle>

            <div className="flex flex-col items-start justify-start gap-2">
              {data.location && <BlockExpertise labelVariant="subtitle" icon="globe_location_pin" label={data.location.label} />}
            </div>
          </div>
        </CardContent>
      </Card>
    </>
  );
};

export default CardDetail;
