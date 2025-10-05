import { Icon } from "@/components/icon";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { FC } from "react";
import { InView } from "react-intersection-observer";

type BlockLoadMoreProps = {
  allFetched: boolean;
  fetchNextPage: () => void;
  isFetchingNextPage: boolean;
  hasNoData: boolean;
};

const BlockLoadMore: FC<BlockLoadMoreProps> = ({ allFetched, fetchNextPage, isFetchingNextPage, hasNoData }) => {
  return (
    <InView
      as="div"
      threshold={0.5}
      className={cn("flex justify-center items-center", (hasNoData || allFetched) && "hidden")}
      onChange={(inView) => {
        if (inView && !allFetched) fetchNextPage();
      }}
    >
      <Button onClick={fetchNextPage} variant="secondary_grey" size="sm" disabled={isFetchingNextPage}>
        <span>Load More</span>

        {isFetchingNextPage ? (
          <Icon size="md" className="animate-spin">
            progress_activity
          </Icon>
        ) : (
          <Icon size="md" className="">
            arrow_downward
          </Icon>
        )}
      </Button>
    </InView>
  );
};

export default BlockLoadMore;
