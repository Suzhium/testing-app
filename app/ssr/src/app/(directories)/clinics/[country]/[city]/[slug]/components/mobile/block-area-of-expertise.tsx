"use client";
import { Tag } from "@/components/tag";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { TClinic } from "@/types/directories-clinics";
import { type FC, useEffect, useRef, useState } from "react";

type BlockAreaOfExpertiseProps = {
  data: TClinic;
};

const VISIBLE_ITEM_COUNT = 3;
const ITEM_HEIGHT = 22.5;

const BlockAreaOfExpertise: FC<BlockAreaOfExpertiseProps> = ({ data }) => {
  const [showAll, setShowAll] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const [listHeight, setListHeight] = useState(0);
  const visibleListHeight = ITEM_HEIGHT * VISIBLE_ITEM_COUNT;

  if (!data.treatments || data.treatments.length === 0) return null;

  useEffect(() => {
    requestAnimationFrame(() => {
      const h = contentRef.current?.scrollHeight || 0;
      setListHeight(h);
    });
  }, []);

  return (
    <div className="space-y-2">
      <Text variant="subheading2">Areas of Expertise</Text>

      <div
        ref={contentRef}
        style={{
          maxHeight: showAll ? `${listHeight}px` : `${visibleListHeight}px`,
          overflow: "hidden",
          transition: "max-height 0.3s ease",
        }}
      >
        {data.treatments?.map((treatment, treatmentIndex) => {
          return (
            <Tag key={`${treatment.label}-${treatmentIndex}`} className="inline-block mr-3 mb-3">
              {treatment.label}
            </Tag>
          );
        })}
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
            {showAll ? "See Less" : "See All"}
          </Button>
        </div>
      )}
    </div>
  );
};

export default BlockAreaOfExpertise;
