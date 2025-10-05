import Link from "next/link";
import { type FC, Fragment } from "react";

import Image from "@/components/image";
import BadgeStatus from "@/components/learn/badge-status";
import BlockPercentage from "@/components/learn/block-percentage";
import BlockStats from "@/components/learn/block-stats";
import { Text } from "@/components/ui/text";
import { TLearnCourse } from "@/types/learn";

type CardCourseProps = {
  course: TLearnCourse;
};

const CardCourse: FC<CardCourseProps> = ({ course }) => {
  const showProgressAndStatus = course?.progress !== undefined && ["ACTIVE", "CANCELLED"].includes(course.subscription_status);

  return (
    <Link href={`/learn/courses/${course.slug}`}>
      <Image src={course.images.header_image} className="bg-neutral-n100 aspect-auto h-[315px] tablet:h-[394px] desktop:h-[394px]">
        <Fragment>
          {showProgressAndStatus && (
            <div className="absolute z-10 top-4 right-4">
              <BadgeStatus status={course.progress_status} />
            </div>
          )}

          <div className="absolute inset-x-0 bottom-0 z-20 p-4 space-y-2 bg-gradient-to-t from-black/80 to-transparent rounded-b-xl">
            <Text variant="h4" className="text-white line-clamp-2">
              {course.name}
            </Text>

            <BlockStats color="white" noOfModules={course.number_of_modules || 0} duration={course.estimated_time || 0} />

            {showProgressAndStatus && course?.progress >= 0 && <BlockPercentage color="white" percentage={course.progress} />}
          </div>
        </Fragment>
      </Image>
    </Link>
  );
};

export default CardCourse;
