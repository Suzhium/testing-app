"use client";

import ListItemHelp from "@/components/learn/list-item-help";
import { Text } from "@/components/ui/text";
import { useCourseDetail } from "@/hooks/use-course-detail";
import type { FC } from "react";

type SectionWhatYouWillLearnProps = {};

const SectionWhatYouWillLearn: FC<SectionWhatYouWillLearnProps> = () => {
  const { course } = useCourseDetail();
  if (!course) return null;

  return (
    <section className="hidden desktop:block bg-neutral-n0">
      <div className="w-full max-w-7xl mx-auto px-19 py-15 space-y-6">
        <Text variant="h4">A Clear Framework That Works</Text>

        <div className="">
          <ul className="flex flex-col gap-4">
            {course.key_points.map((point) => (
              <ListItemHelp key={point} highlight>
                {point}
              </ListItemHelp>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default SectionWhatYouWillLearn;
