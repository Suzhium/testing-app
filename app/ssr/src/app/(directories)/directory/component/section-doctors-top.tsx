"use client";

import SectionNotAvailable from "@/app/(directories)/directory/component/section-not-available";
import Container from "@/components/container";
import { Icon } from "@/components/icon";
import Image from "@/components/image";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";
import { TDirectory } from "@/types/directories-directory";
import { TDoctor } from "@/types/directories-doctors";
import Link from "next/link";
import { type FC, Fragment, memo } from "react";

type SectionDoctorsTopProps = {
  location: string;
  treatment: string;
  label: string;
  items: Array<TDoctor> | null;
  locationId: TDirectory["location_id"];
  treatmentId: TDirectory["treatment_id"];
};

export const moduleCarouselContentClassName = "items-stretch gap-0 ml-0";
export const moduleCarouselItemClassName = "flex-none pl-0 mr-4 desktop:mr-6 min-w-0 w-[220px] desktop:w-[264px]";

const SectionDoctorsTop: FC<SectionDoctorsTopProps> = memo(({ location, treatment, label, items, locationId, treatmentId }) => {
  if (!items || items.length === 0) return <SectionNotAvailable type="doctor" location={location} treatment={treatment} />;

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
                {items?.map((item, index) => (
                  <Fragment key={item.id}>
                    <CarouselItem
                      className={cn(moduleCarouselItemClassName, index === 0 && "ml-4 desktop:ml-0", index === items.length - 1 && "desktop:mr-0")}
                    >
                      <Link href={`/doctors/${item.slug}`}>
                        <div className="w-auto bg-neutral-n100 rounded-xl p-4 flex flex-col items-center gap-4">
                          <Image
                            showNoImageIfEmpty
                            src={item?.image_url || ""}
                            alt={item.full_name}
                            className="rounded-full aspect-square size-30 select-none"
                            imageClassName="bg-neutral-n0 aspect-square size-30"
                          />

                          <div className="flex flex-col items-center gap-1">
                            <Text variant="body" className="font-semibold text-center line-clamp-1 select-none">
                              {item.full_name}
                            </Text>

                            <Text variant="body2" className="font-medium text-center line-clamp-1 select-none">
                              {item.years_of_experience} Years of Practice
                            </Text>

                            {item.languages && (
                              <Text variant="body2" className="font-normal text-center line-clamp-1 select-none">
                                Speaks {item.languages.map((lang, i) => (i > 0 ? `, ${lang.label}` : lang.label)).join("")}
                              </Text>
                            )}
                          </div>
                        </div>
                      </Link>
                    </CarouselItem>
                  </Fragment>
                ))}
              </CarouselContent>
            </div>
          </div>

          <div className="mx-4 desktop:mx-0">
            <Button asChild variant="secondary">
              <Link href={`/doctors?loc=${locationId}&treatment=${treatmentId}`}>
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

export default SectionDoctorsTop;
