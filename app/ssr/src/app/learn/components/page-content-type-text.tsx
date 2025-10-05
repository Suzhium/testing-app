import Image from "@/components/image";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { convertTooltipToReact, injectTooltip } from "@/lib/html";
import { TLearnPage } from "@/types/learn";
import type { FC } from "react";

type PageContentTypeTextProps = {
  data: TLearnPage;
};

const PageContentTypeText: FC<PageContentTypeTextProps> = ({ data }) => {
  const hasCta = data.cta_title && data.cta_label && data.cta_avatar && data.cta_link;

  return (
    <>
      <div>
        {!!data.youtube_video_url && (
          <div className="w-full max-w-[552px] aspect-video mx-auto">
            <iframe
              className="w-full h-full"
              src={data.youtube_video_url}
              title={data.title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        )}
        {!data.youtube_video_url && !!data.image_urls && <Image hideIfEmpty src={data.image_urls} imageClassName="bg-contain" />}
      </div>

      <div className="space-y-2">
        <Text variant="subheading">{data.title}</Text>

        <div className="space-y-1">
          <Text variant="body" as="div" className="">
            {convertTooltipToReact(injectTooltip(data.description, data.tooltips))}
          </Text>
        </div>
      </div>

      <div className="space-y-4">
        {hasCta && (
          <div className="bg-primary-p100 px-3 pt-3 pb-1.5 rounded-lg flex flex-row items-start gap-4">
            <img src={data.cta_avatar} alt="" className="rounded-full size-10" />

            <div>
              <Text variant="body2">{data.cta_title}</Text>
              <Button asChild variant="tertiary" size="sm" className="!p-0 hover:bg-transparent active:bg-transparent">
                <a href={data.cta_link} target="_blank" rel="noopener noreferrer">
                  <Text as="span" variant="body2" className="font-semibold text-primary-p500">
                    {data.cta_label}
                  </Text>
                </a>
              </Button>
            </div>
          </div>
        )}

        {data.reference_sources && data.reference_sources.length >= 1 && (
          <div className="bg-neutral-n200 p-4 rounded-lg">
            <Text variant="caption">References: {data.reference_sources.join(", ")}</Text>
          </div>
        )}
      </div>
    </>
  );
};

export default PageContentTypeText;
