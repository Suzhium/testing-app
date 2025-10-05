"use client";

import { Icon } from "@/components/icon";
import { Tag } from "@/components/tag";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";
import { TDoctor } from "@/types/directories-doctors";
import { type FC, useEffect, useRef, useState } from "react";

type CardAboutProps = {
  data: TDoctor;
  className?: string;
};

const VISIBLE_ITEM_COUNT = 3;
const ITEM_HEIGHT = 24;

const CardAbout: FC<CardAboutProps> = ({ data, className }) => {
  const [showAll, setShowAll] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const [listHeight, setListHeight] = useState(0);
  const visibleListHeight = ITEM_HEIGHT * VISIBLE_ITEM_COUNT;
  const hasTreatments = data.treatments?.length ?? 0;
  const hasFullBio = data.full_bio;

  if (!data.treatments && !data.full_bio) return null;

  const recalculateHeight = () => {
    const h = contentRef.current?.scrollHeight || 0;
    setListHeight(h);
  };

  useEffect(() => {
    // Initial height calculation
    recalculateHeight();

    // Recalculate height on window resize
    const handleResize = () => recalculateHeight();
    window.addEventListener("resize", handleResize);

    // Cleanup event listener on unmount
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  if (!hasTreatments && !hasFullBio) return null;

  return (
    <Card className={cn("@container/content p-0 rounded-xl border-none shadow-none", className)}>
      <CardContent className="p-5 space-y-8">
        {hasTreatments && (
          <div className="space-y-3">
            <Text as="h2" variant="h6">
              Areas of Expertise
            </Text>
            <div>
              {data.treatments?.map((treatment, treatmentIndex) => {
                return (
                  <Tag key={`${treatment.label}-${treatmentIndex}`} className="inline-block mr-3 mb-3">
                    {treatment.label}
                  </Tag>
                );
              })}
            </div>
          </div>
        )}

        {hasFullBio && (
          <div className="space-y-3">
            <Text as="h2" variant="h6">
              About
            </Text>

            <div
              ref={contentRef}
              style={{
                maxHeight: showAll ? `${listHeight}px` : `${visibleListHeight}px`,
                overflow: "hidden",
                transition: "max-height 0.3s ease",
              }}
            >
              <Text className="">{data.full_bio}</Text>
            </div>

            {listHeight > visibleListHeight && (
              <div className="text-right">
                <Button
                  className="font-semibold"
                  size="rg"
                  variant="tertiary"
                  onClick={() => {
                    setShowAll((prev) => !prev);
                  }}
                >
                  {showAll ? "Read Less" : "Read More"}

                  <Icon
                    variant="outlined"
                    size="md"
                    className={cn(
                      "text-primary-p500 ml-auto",
                      "transition-all duration-300 ease-in-expo",
                      !showAll && "rotate-90",
                      showAll && "-rotate-90",
                    )}
                  >
                    chevron_right
                  </Icon>
                </Button>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default CardAbout;
