import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import type { FC } from "react";
import BlockExpertise from "./block-expertise";

type CardDoctorLoadingProps = {};

const CardDoctorLoading: FC<CardDoctorLoadingProps> = () => {
  return (
    <Card className="@container/content p-0 rounded-xl bg-neutral-n200 border-none shadow-none min-w-[343px] md:min-w-auto">
      <CardContent className="flex flex-col @[343px]/content:flex-row items-stretch justify-start gap-3 p-4">
        <div className="flex-none whitespace-nowrap">
          <Skeleton className="rounded-xl size-23.75 md:size-24" />
        </div>

        <div className="flex-1 flex flex-col items-stretch justify-start gap-1 md:gap-1.5">
          <CardTitle>
            <Skeleton className="w-1/2 h-4 rounded-md" />
          </CardTitle>

          <div className="flex flex-col items-start justify-start gap-1">
            <BlockExpertise isLoading icon="medical_services" label={<Skeleton className="w-40 h-4 rounded-md" />} />
            <BlockExpertise isLoading icon="globe_location_pin" label={<Skeleton className="w-30 h-4 rounded-md" />} />
            <BlockExpertise isLoading icon="translate" label={<Skeleton className="w-20 h-4 rounded-md" />} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
export default CardDoctorLoading;
