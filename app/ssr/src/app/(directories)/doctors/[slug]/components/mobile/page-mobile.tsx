import BottomAppBar from "@/components/bottom-app-bar";
import ButtonBack from "@/components/button-back";
import Container from "@/components/container";
import Image from "@/components/image";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";
import { TDoctor } from "@/types/directories-doctors";
import type { FC } from "react";
import { InView } from "react-intersection-observer";
import BlockLoginPrompt from "../block-login-prompt";
import CardAppointments from "../card-appointments";
import CardAwards from "../card-awards";
import CardExperiences from "../card-experiences";
import CardQualifications from "../card-qualifications";
import BlockAbout from "./block-about";
import BlockAreaOfExpertise from "./block-area-of-expertise";
import BlockDetail from "./block-detail";

type PageMobileProps = {
  data: TDoctor;
  onTitleViewChange?: (inView: boolean) => void;
};

const PageMobile: FC<PageMobileProps> = ({ data, onTitleViewChange }) => {
  if (!data) return null;

  const block = data.limit.is_limited && data.limit.remaining <= 0;

  return (
    <Container className={cn("p-0 bg-neutral-n100", block && "overflow-hidden h-[calc(100dvh-var(--desktop-header-height)))]")}>
      <Image src={data.image_url} className="min-h-[250px] desktop:min-h-[463px] max-w-full max-h-full rounded-none aspect-video">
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

        {!block && data.experiences && <CardExperiences className="bg-neutral-n0 rounded-none" data={data} />}
        {!block && data.qualifications && <CardQualifications className="bg-neutral-n0 rounded-none" data={data} />}
        {!block && data.appointments && <CardAppointments className="bg-neutral-n0 rounded-none" data={data} />}
        {!block && data.awards && <CardAwards className="bg-neutral-n0 rounded-none" data={data} />}
      </div>

      {!block && (
        <BottomAppBar className="flex flex-col gap-4 items-center">
          <Text variant="body2" className="font-semibold">
            Not sure which doctor is right for you?
          </Text>
          <Button asChild variant="default" size="default" className="w-full">
            <a href="/care/video-call/schedule">Book a Care Navigator Call</a>
          </Button>
        </BottomAppBar>
      )}

      {block && <BlockLoginPrompt data={data} />}
    </Container>
  );
};

export default PageMobile;
