import { Skeleton } from "@/components/ui/skeleton";
import { FC } from "react";

type CardModuleLoadingProps = {};

const CardModuleLoading: FC<CardModuleLoadingProps> = () => {
  return (
    <div className="aspect-video h-[88px] desktop:h-[135px]">
      <Skeleton className="h-full rounded-xl" />
    </div>
  );
};

export default CardModuleLoading;
