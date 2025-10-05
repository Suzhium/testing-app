import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";
import type { FC } from "react";

type ImageProps = {
  src: string;
  alt?: string; // Add alt text for SEO and accessibility
  className?: string;
  imageClassName?: string;
  children?: React.ReactElement;
  hideIfEmpty?: boolean;
  showNoImageIfEmpty?: boolean; // New prop to control visibility of "No Image" text
};

const Image: FC<ImageProps> = ({ src, alt, className, imageClassName, children, hideIfEmpty = false, showNoImageIfEmpty = false }) => {
  if (!src && hideIfEmpty) return null;

  return (
    <div
      className={cn("rounded-xl relative overflow-hidden", "w-auto aspect-video", className)}
      role="img" // Role to indicate this is an image
      aria-label={alt} // Use alt text for accessibility
    >
      {showNoImageIfEmpty && !src && (
        <div className={cn("absolute inset-0 inline-flex items-center justify-center bg-neutral-n0 z-0 px-4 select-none", imageClassName)}>
          <Text variant="body2" className="italic text-neutral-n600">
            No Image
          </Text>
        </div>
      )}

      {src && (
        <div className={cn("absolute inset-0 bg-cover bg-center bg-no-repeat z-1", imageClassName)} style={{ backgroundImage: `url("${src}")` }} />
      )}

      {!!children && children}

      {/* Visually hidden text for SEO if alt is provided */}
      {alt && <span className="sr-only">{alt}</span>}
    </div>
  );
};

export default Image;
