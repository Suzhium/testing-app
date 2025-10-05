import { Skeleton } from "@/components/ui/skeleton";
import { FC } from "react";

type CardCourseLoadingProps = {};

const CardCourseLoading: FC<CardCourseLoadingProps> = () => {
  return (
    <div className="aspect-auto h-[315px] tablet:h-[394px] desktop:h-[394px]">
      <Skeleton className="h-full rounded-xl" />
    </div>
  );
};

export default CardCourseLoading;
