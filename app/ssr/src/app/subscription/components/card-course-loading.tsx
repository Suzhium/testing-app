import { Skeleton } from "@/components/ui/skeleton";
import { FC } from "react";

type CardCourseLoadingProps = {};

const CardCourseLoading: FC<CardCourseLoadingProps> = () => {
  return (
    <div className="aspect-auto h-[216px] desktop:h-[600px]">
      <Skeleton className="h-full rounded-xl" />
    </div>
  );
};

export default CardCourseLoading;
