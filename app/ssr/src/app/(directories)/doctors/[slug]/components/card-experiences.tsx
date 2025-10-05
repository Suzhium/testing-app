"use client";

import { Icon } from "@/components/icon";
import Image from "@/components/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Text } from "@/components/ui/text";
import { formatYearOrWord } from "@/lib/string";
import { cn } from "@/lib/utils";
import { TDoctor } from "@/types/directories-doctors";
import { type FC, Fragment, useState } from "react";

type CardExperiencesProps = {
  data: TDoctor;
  className?: string;
};

const VISIBLE_ITEM_COUNT = process.env.NODE_ENV === "development" ? 1 : 3;

const CardExperiences: FC<CardExperiencesProps> = ({ data, className }) => {
  const [showAll, setShowAll] = useState(false);
  const totalCount = data.experiences?.length || 0;

  // Determine the items to display based on `showAll`
  const visibleItems = showAll ? data.experiences : data.experiences?.slice(0, VISIBLE_ITEM_COUNT);

  if (totalCount === 0) return null;

  return (
    <Card className={cn("@container/content p-0 rounded-xl border-none shadow-none", className)}>
      <CardContent className="p-0 space-y-6">
        <Text as="h2" variant="h6" className="px-5 pt-5">
          Experiences
        </Text>

        <div className="flex flex-col items-stretch gap-5 px-5">
          {visibleItems?.map((item, itemIndex) => {
            const detailLine1 = item.organisation;
            const detailLine2 = [formatYearOrWord(item.start_year, item.end_year), item.country].filter(Boolean).join(" ∙ ");

            return (
              <Fragment key={`${item.title}-${itemIndex}`}>
                {itemIndex > 0 && <Separator />}

                <div className="flex flex-row items-start gap-3">
                  <div className="flex-none whitespace-nowrap">
                    <Image
                      showNoImageIfEmpty
                      src={item.image_url || "/images/ic-blank-org.webp"}
                      alt={item.title}
                      className="rounded-none aspect-square size-18"
                    />
                  </div>

                  <div className="flex-1 space-y-1">
                    {item.title && (
                      <Text variant="body" className="font-medium">
                        {item.title}
                      </Text>
                    )}

                    {detailLine1 && <Text variant="body2">{detailLine1}</Text>}

                    {detailLine2 && (
                      <Text variant="body2" className="text-neutral-n700">
                        {detailLine2}
                      </Text>
                    )}
                  </div>
                </div>
              </Fragment>
            );
          })}
        </div>
        <div className={cn("", VISIBLE_ITEM_COUNT >= totalCount && "hidden")}>
          <Separator />
          <div className="px-5 !py-2 flex flex-col items-center">
            <Button
              className="font-semibold"
              size="sm"
              variant="tertiary"
              onClick={() => {
                setShowAll((prev) => !prev);
              }}
            >
              {showAll ? "See Less Experiences" : `See All ${totalCount} Experiences`}

              <Icon
                variant="outlined"
                size="md"
                className={cn(
                  "text-primary-p500 ml-auto",
                  "transition-all duration-300 ease-in-out",
                  !showAll && "rotate-90",
                  showAll && "-rotate-90",
                )}
              >
                chevron_right
              </Icon>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default CardExperiences;
