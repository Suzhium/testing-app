import BottomAppBar from "@/components/bottom-app-bar";
import ButtonBack from "@/components/button-back";
import Container from "@/components/container";
import Image from "@/components/image";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { TClinic } from "@/types/directories-clinics";
import type { FC } from "react";
import { InView } from "react-intersection-observer";
import CardAddress from "../card-address";
import BlockAbout from "./block-about";
import BlockAreaOfExpertise from "./block-area-of-expertise";
import BlockDetail from "./block-detail";

type PageMobileProps = {
  data: TClinic;
  onTitleViewChange?: (inView: boolean) => void;
};

const PageMobile: FC<PageMobileProps> = ({ data, onTitleViewChange }) => {
  if (!data) return null;

  return (
    <Container className="p-0 bg-neutral-n100">
      <Image src={data.image_url || ""} className="min-h-[250px] desktop:min-h-[463px] max-w-full max-h-full rounded-none aspect-video">
        <div className="block desktop:hidden absolute top-0 left-0 m-4 z-20">
          <ButtonBack defaultHref="/clinics" />
        </div>
      </Image>

      <div className="space-y-2 mb-2">
        <div className="bg-neutral-n0 rounded-none px-4 py-5 space-y-7">
          <InView as="div" onChange={onTitleViewChange}>
            <BlockDetail data={data} />
          </InView>
          <BlockAreaOfExpertise data={data} />
          <BlockAbout data={data} />
        </div>

        {data.address && <CardAddress className="bg-neutral-n0 rounded-none" data={data} />}
      </div>

      <BottomAppBar className="flex flex-col gap-4 items-center">
        <Text variant="body2" className="font-semibold">
          Not sure which clinic is right for you?
        </Text>
        <Button asChild variant="default" size="default" className="w-full">
          <a href="/care/video-call/schedule">Book a Care Navigator Call</a>
        </Button>
      </BottomAppBar>
    </Container>
  );
};

export default PageMobile;
