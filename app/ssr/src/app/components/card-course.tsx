import { Icon } from "@/components/icon";
import Image from "@/components/image";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { THomeHighlight } from "@/types/home";
import Link from "next/link";
import { type FC, Fragment } from "react";

type CardCourseProps = {
  course: THomeHighlight;
};

const CardCourse: FC<CardCourseProps> = ({ course }) => {
  return (
    <Link href={course.path}>
      <Image
        src={`${process.env.NEXT_PUBLIC_R2_BUCKET_URL}${course.imagePath}`}
        className="aspect-4/3 desktop-lg:min-h-[240px] desktop:h-auto h-full"
      >
        <Fragment>
          <div className="z-20 absolute inset-x-0 top-0 px-5 pt-5 py-12 space-y-2 bg-gradient-to-b from-black/40 to-transparent rounded-b-xl">
            <div className="flex flex-row items-center justify-between">
              <Text variant="h6" className="text-white line-clamp-1">
                {course.name}
              </Text>

              <Button type="button" variant="ghost" size="icon_sm" className="hover:bg-neutral-n0/10">
                <Icon size="lg" className="text-white">
                  arrow_right_alt
                </Icon>
              </Button>
            </div>
          </div>
        </Fragment>
      </Image>
    </Link>
  );
};

export default CardCourse;
