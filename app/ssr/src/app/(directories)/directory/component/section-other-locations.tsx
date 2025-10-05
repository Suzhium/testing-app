import Container from "@/components/container";
import Image from "@/components/image";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";
import { TDirectoryLocation } from "@/types/directories-directory";
import Link from "next/link";
import { type FC, Fragment, memo } from "react";

type SectionOtherLocationsProps = {
  label: string;
  items: Array<TDirectoryLocation>;
};

const Content = ({ item }: { item: TDirectoryLocation }) => {
  return (
    <div className={cn("w-full flex flex-col items-stretch", "col-span-1 space-y-3")}>
      <Image
        showNoImageIfEmpty
        // src="https://picsum.photos/id/1/1280/800"
        src={item.image_url}
        alt={item.image_alt_text}
        className="rounded-xl w-full bg-neutral-n100"
      />
      <Text variant="body" className="font-semibold">
        {item.name}
      </Text>
    </div>
  );
};

const SectionOtherLocations: FC<SectionOtherLocationsProps> = memo(({ label, items }) => {
  if (!items || items.length === 0) return null;

  return (
    <section className="px-4 desktop:px-19">
      <Container className="flex flex-col gap-8 desktop:px-19">
        <Text variant="h4">{label}</Text>

        <div className="grid grid-cols-2 tablet:grid-cols-3 desktop:grid-cols-4 gap-6">
          {items.map((item, index) => {
            return (
              // biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
              <Fragment key={index}>
                {item.slug ? (
                  <Link href={`/directory/${item.slug}`} className="flex flex-col items-start">
                    <Content item={item} />
                  </Link>
                ) : (
                  <div className="flex flex-col items-start">
                    <Content item={item} />
                  </div>
                )}
              </Fragment>
            );
          })}
        </div>
      </Container>
    </section>
  );
});

export default SectionOtherLocations;
