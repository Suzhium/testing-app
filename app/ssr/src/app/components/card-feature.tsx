import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";
import Link from "next/link";
import type { FC } from "react";

export type CardFeatureProps = {
  title: string;
  ctaLabel: string;
  ctaPath: string;
  imagePath: string;
  className?: string;
};

const CardFeature: FC<CardFeatureProps> = ({ title, ctaLabel, ctaPath, imagePath, className }) => {
  return (
    <div className={cn("bg-neutral-n200 rounded-xl px-6 pt-6 flex flex-col items-center justify-between gap-6 h-full", className)}>
      <div className="flex flex-col items-center justify-center gap-5 pb-6">
        <Text variant="h6" className="text-center">
          {title}
        </Text>
        <Button asChild variant="default" size="sm" className="min-w-55">
          <Link href={ctaPath}>{ctaLabel}</Link>
        </Button>
      </div>

      {imagePath && (
        <div className="mt-6">
          <img alt={title} src={`${process.env.NEXT_PUBLIC_R2_BUCKET_URL}${imagePath}`} className="w-full" />
        </div>
      )}
    </div>
  );
};

export default CardFeature;
