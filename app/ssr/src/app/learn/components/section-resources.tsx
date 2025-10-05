import { Icon } from "@/components/icon";
import { Text } from "@/components/ui/text";
import { useCourseDetail } from "@/hooks/use-course-detail";
import { TLearnCourseResource } from "@/types/learn";
import Link from "next/link";
import type { FC } from "react";

type SectionResourcesProps = {};

const Item = ({ resource, isLocked }: { resource: TLearnCourseResource; isLocked: boolean }) => {
  return (
    <div className="flex items-center gap-3 p-2">
      <Icon variant="filled" size="xl" className={isLocked ? "text-neutral-n600" : "text-primary-p500"}>
        {isLocked ? "lock" : "download"}
      </Icon>

      <Text variant="body" className="font-medium break-normal truncate">
        {resource.title}
      </Text>
    </div>
  );
};

const SectionResources: FC<SectionResourcesProps> = () => {
  const { course } = useCourseDetail();
  if (!course || !course?.resources) return null;

  return (
    <section className="space-y-6">
      <Text variant="h4">Course Resources</Text>
      <div className="bg-neutral-n0 rounded-xl p-4">
        <ul className="space-y-1">
          {course?.resources?.map((resource, index) => {
            const isCurrentResourceLocked = resource.locked && course.subscription_status !== "ACTIVE";

            if (!isCurrentResourceLocked && resource.url) {
              return (
                // biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
                <li key={index}>
                  <Link href={resource.url} target="_blank" rel="noopener noreferrer">
                    <Item resource={resource} isLocked={isCurrentResourceLocked} />
                  </Link>
                </li>
              );
            }

            return (
              // biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
              <li key={index}>
                <Item resource={resource} isLocked={isCurrentResourceLocked} />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default SectionResources;
