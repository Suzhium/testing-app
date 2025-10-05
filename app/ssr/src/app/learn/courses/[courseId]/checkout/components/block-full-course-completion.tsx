import { AdaptiveContent } from "@/components/adaptive-content";
import { Text } from "@/components/ui/text";
import Image from "next/image";
import type { FC } from "react";

type BlockFullCourseCompletionProps = {
  courseName: string;
};

const BlockFullCourseCompletion: FC<BlockFullCourseCompletionProps> = ({ courseName }) => {
  return (
    <div className="w-[100dvw] h-[100dvh] fixed inset-0 z-[99999] bg-neutral-n0">
      <div className="px-4 py-6 desktop:px-6 desktop:py-14 h-full flex flex-col items-center justify-between">
        <div>
          <Image alt="Zora" src="/zora.svg" width={77} height={20} className="select-none pointer-events-none" />
        </div>

        <div>
          <AdaptiveContent
            desktop={
              <div className="flex flex-col items-center gap-1">
                <div>
                  <img src="/images/ic-course-subscribed.gif" alt="Course Subscribed" width={209} height={154} className="mx-auto mb-4" />
                </div>

                <Text variant="h5">You have unlocked access to the {courseName}!</Text>
              </div>
            }
            mobile={
              <div className="flex flex-col items-center gap-3">
                <div>
                  <img src="/images/ic-course-subscribed.gif" alt="Course Subscribed" width={180} height={132.63} className="mx-auto mb-4" />
                </div>

                <Text variant="h6" className="text-center">
                  You have unlocked access to the {courseName}!
                </Text>
              </div>
            }
          />
        </div>

        <div> </div>
      </div>
    </div>
  );
};

export default BlockFullCourseCompletion;
