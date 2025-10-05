import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";
import Image from "next/image";
import type { FC } from "react";

type CardFeatureProps = {
  title?: string;
  description?: string;
  imageUrl: string;
  imageAlt: string;
  imageOnRight?: boolean;
};

const CardFeature: FC<CardFeatureProps> = ({ title, description, imageUrl, imageAlt, imageOnRight = false }) => {
  return (
    <div className="grid grid-cols-1 desktop:grid-cols-2 gap-4 desktop:gap-8 items-center">
      {imageUrl && (
        <div className={cn("order-first inline-flex items-start justify-start h-full", imageOnRight && "desktop:order-last")}>
          <Image alt={imageAlt} src={imageUrl} width={456} height={255} className="w-full h-auto max-w-full rounded-xl" />
        </div>
      )}

      <div className="space-y-4">
        <Text as="h2" variant="h5">
          {title}
        </Text>
        <Text variant="body">{description}</Text>
      </div>
    </div>
  );
};

export default CardFeature;
