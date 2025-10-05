import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { TDoctor } from "@/types/directories-doctors";
import { type FC, useEffect, useRef, useState } from "react";

type BlockAboutProps = {
  data: TDoctor;
};

const VISIBLE_ITEM_COUNT = 3;
const ITEM_HEIGHT = 24;

const BlockAbout: FC<BlockAboutProps> = ({ data }) => {
  const [showAll, setShowAll] = useState(false);
  const [listHeight, setListHeight] = useState(0);
  const contentAboutRef = useRef<HTMLDivElement>(null);
  const visibleListHeight = ITEM_HEIGHT * VISIBLE_ITEM_COUNT;

  const recalculateHeight = () => {
    const h = contentAboutRef.current?.scrollHeight || 0;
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

  if (!data.full_bio) return null;

  return (
    <div className="space-y-2">
      <Text variant="subheading2">About</Text>

      <div
        ref={contentAboutRef}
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
          </Button>
        </div>
      )}
    </div>
  );
};

export default BlockAbout;
