import ButtonBack from "@/components/button-back";
import Container from "@/components/container";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { TClinic } from "@/types/directories-clinics";
import type { FC } from "react";
import CardAbout from "./card-about";
import CardAddress from "./card-address";
import CardDetail from "./card-detail";

type PageDesktopProps = {
  data: TClinic;
};

const PageDesktop: FC<PageDesktopProps> = ({ data }) => {
  if (!data) return null;

  return (
    <Container className="desktop:p-8 desktop-lg:px-19 desktop-lg:py-15">
      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 flex flex-row gap-12">
          <div className="flex-none">
            <ButtonBack defaultHref="/clinics" />
          </div>

          <div className="flex-1 space-y-6">
            <CardDetail className="bg-neutral-n200" data={data} />
            {((data.treatments && data.treatments.length > 0) || data.full_bio) && <CardAbout className="bg-neutral-n200" data={data} />}
            {data.address && <CardAddress className="bg-neutral-n200" data={data} />}
          </div>
        </div>

        <div className="col-span-1">
          <div className="shadow-sm rounded-xl">
            <div className="space-y-6">
              <img src="/images/banner-doctor.webp" alt="Clinic Banner" className="w-full h-auto" />
            </div>

            <div className="space-y-3 p-5 bg-neutral-n100 rounded-b-xl">
              <Text variant="h6" className="">
                Not sure which clinic is right for you?
              </Text>

              <div className="space-y-4">
                <Text variant="body" className="">
                  Our Care Navigators will help you find the right clinic for your treatment.
                </Text>

                <ul className="list-disc list-outside pl-4 space-y-3">
                  <Text as="li" variant="body" className="">
                    Personalised recommendations based on your needs and goals.
                  </Text>
                  <Text as="li" variant="body" className="">
                    Clear guidance on what to expect, timelines, and more.
                  </Text>
                  <Text as="li" variant="body" className="">
                    Get answers to all your questions, no matter how big or small.
                  </Text>
                </ul>
                <Button asChild variant="default" size="rg" className="w-full">
                  <a href="/care/video-call/schedule">Book a Care Navigator Call</a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
};

export default PageDesktop;
