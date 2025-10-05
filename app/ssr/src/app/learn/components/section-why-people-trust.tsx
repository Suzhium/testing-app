import { useApiGetTestimonialList } from "@/api/learn/testimonials";
import CardStory from "@/app/navigate/components/card-story";
import { Icon } from "@/components/icon";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Text } from "@/components/ui/text";
import { useCourseDetail } from "@/hooks/use-course-detail";
import type { FC } from "react";

type SectionWhyPeopleTrustProps = {};

const SectionWhyPeopleTrust: FC<SectionWhyPeopleTrustProps> = () => {
  const { course } = useCourseDetail();

  const { data } = useApiGetTestimonialList({
    courseId: course?.id,
    pagination: { limit: 3, page: 1 },
    opts: { enabled: !!course?.id },
  });
  if (!course) return null;

  const stories = data?.data || [];

  return (
    <section className="space-y-6">
      <Text variant="h4">Why People Trust Zora</Text>

      {stories.length === 0 && (
        <Alert className="bg-neutral-n0 flex gap-2 h-auto">
          <Icon size="sm">info</Icon>
          <AlertDescription>No testimonials available for this course</AlertDescription>
        </Alert>
      )}
      {stories
        // To avoid showing empty stories
        .filter((s) => !!s.content)
        .map((story) => (
          <CardStory
            key={story.id}
            content={story.content}
            sender={`${[story.author_name, story.author_age].filter(Boolean).join(", ")}`}
            imagePath={story.author_avatar}
            className="bg-neutral-n0"
          />
        ))}
    </section>
  );
};

export default SectionWhyPeopleTrust;
