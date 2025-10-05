"use client";

import SectionNotAvailable from "@/app/(directories)/directory/component/section-not-available";
import Container from "@/components/container";
import { Icon } from "@/components/icon";
import Image from "@/components/image";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";
import { TClinic } from "@/types/directories-clinics";
import { TDirectory } from "@/types/directories-directory";
import { kebabCase } from "lodash-es";
import Link from "next/link";
import { type FC, Fragment, memo } from "react";
import { moduleCarouselContentClassName, moduleCarouselItemClassName } from "./section-doctors-top";

type SectionClinicsTopProps = {
  location: string;
  treatment: string;
  label: string;
  items: Array<TClinic> | null;
  locationId: TDirectory["location_id"];
  treatmentId: TDirectory["treatment_id"];
};

const SectionClinicsTop: FC<SectionClinicsTopProps> = memo(({ location, treatment, label, items, locationId, treatmentId }) => {
  if (!items || items.length === 0) return <SectionNotAvailable type="clinic" location={location} treatment={treatment} />;

  return (
    <section className="px-0 desktop:px-19">
      <Carousel opts={{ align: "start", dragFree: true }}>
        <Container className="flex flex-col gap-8 desktop:px-19">
          <div className="flex flex-row items-center justify-between mx-4 desktop:mx-0">
            <div className="flex-1">
              <Text as="h2" variant="h4">
                {label}
              </Text>
            </div>

            <div className="flex flex-row items-center gap-3 *:rounded-full *:p-0 *:!size-9">
              <CarouselPrevious customPosition />
              <CarouselNext customPosition />
            </div>
          </div>

          <div className="space-y-5">
            <div>
              <CarouselContent className={moduleCarouselContentClassName}>
                {items.map((item, index) => {
                  const country = kebabCase(item.location?.country || "country");
                  const city = kebabCase(item.location?.city || "city");

                  return (
                    <Fragment key={item.id}>
                      <CarouselItem
                        className={cn(moduleCarouselItemClassName, index === 0 && "ml-4 desktop:ml-0", index === items.length - 1 && "desktop:mr-0")}
                      >
                        <Link href={`/clinics/${country}/${city}/${item.slug}`}>
                          <div className="flex flex-col items-start w-auto gap-4 p-0 bg-neutral-n0 rounded-xl">
                            <Image
                              showNoImageIfEmpty
                              src={item?.image_url || ""}
                              alt={item.full_name}
                              className="w-full select-none rounded-xl"
                              imageClassName="bg-neutral-n100 rounded-xl"
                            />

                            <div className="flex flex-col items-start gap-1">
                              <Text variant="body" className="font-semibold text-left select-none line-clamp-1">
                                {item.full_name}
                              </Text>

                              {item.address.address && (
                                <div className="flex items-center gap-1">
                                  <Icon variant="filled" size="sm" className="text-neutral-n700">
                                    location_on
                                  </Icon>
                                  <Text variant="body2" className="text-left select-none line-clamp-1">
                                    {item.address.address}, {item.address.postal_code}, {item.address.country}
                                  </Text>
                                </div>
                              )}
                            </div>
                          </div>
                        </Link>
                      </CarouselItem>
                    </Fragment>
                  );
                })}
              </CarouselContent>
            </div>
          </div>

          <div className="mx-4 desktop:mx-0">
            <Button asChild variant="secondary">
              <Link href={`/clinics?loc=${locationId}&treatment=${treatmentId}`}>
                See All
                <Icon>arrow_forward</Icon>
              </Link>
            </Button>
          </div>
        </Container>
      </Carousel>
    </section>
  );
});

export default SectionClinicsTop;
