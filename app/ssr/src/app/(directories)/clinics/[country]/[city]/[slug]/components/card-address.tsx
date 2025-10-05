"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Text } from "@/components/ui/text";
import { formatTo12Hour, mapDayToLabel1Based } from "@/lib/date";
import { getGoogleMapsDirectionUrl } from "@/lib/string";
import { cn } from "@/lib/utils";
import { TClinic } from "@/types/directories-clinics";
import { type FC } from "react";
import BlockMap from "./block-map";

type CardAddressProps = {
  data: TClinic;
  className?: string;
};

const CardAddress: FC<CardAddressProps> = ({ data, className }) => {
  const center = { lat: data.address.lat, lng: data.address.lng };
  const address = [data.address.address, data.address.postal_code, data.address.country].filter(Boolean).join(", ");

  return (
    <Card className={cn("p-0 rounded-xl border-none shadow-none", className)}>
      <CardContent className="p-5 space-y-6">
        <Text as="h2" variant="h6">
          Address
        </Text>

        <div>
          <BlockMap center={center} />
        </div>

        <div className="flex flex-col gap-4">
          {address && <Text variant="body">{address}</Text>}

          <Button asChild variant="secondary" size="sm" className="w-full">
            <a href={getGoogleMapsDirectionUrl(center)} target="_blank" rel="noreferrer noopener">
              Get Directions
            </a>
          </Button>
        </div>

        {data.open_hours && data.open_hours.length > 0 && (
          <div className="space-y-4">
            <Text variant="body" className="font-semibold">
              Opening Hours
            </Text>

            {data.open_hours.map((item) => (
              <div key={item.day_of_week} className="grid grid-cols-6 tablet:grid-cols-4 gap-4">
                <Text variant="body" className="col-span-2 tablet:col-span-1">
                  {mapDayToLabel1Based(item.day_of_week)}
                </Text>

                <Text variant="body" className="col-span-4 tablet:col-span-3">
                  {item.open ? (
                    <>
                      {formatTo12Hour(item.open_time)} - {formatTo12Hour(item.close_time)}
                    </>
                  ) : (
                    <>Closed</>
                  )}
                </Text>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default CardAddress;
