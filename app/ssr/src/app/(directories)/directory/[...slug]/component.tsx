"use client";

import CareHeader from "@/app/(directories)/directory/component/header";
import SectionClinicsTop from "@/app/(directories)/directory/component/section-clinics-top";
import SectionDoctorsTop from "@/app/(directories)/directory/component/section-doctors-top";
import SectionFaq from "@/app/(directories)/directory/component/section-faq";
import SectionHero from "@/app/(directories)/directory/component/section-hero";
import SectionOtherLocations from "@/app/(directories)/directory/component/section-other-locations";
import BottomAppBar from "@/components/bottom-app-bar";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import Wrapper from "@/components/wrapper";
import { cn } from "@/lib/utils";
import { TDirectory } from "@/types/directories-directory";
import { type FC, useMemo, useState } from "react";
import { InView } from "react-intersection-observer";

type DirectoryPageComponentProps = {
  data: TDirectory;
};

const DirectoryPageComponent: FC<DirectoryPageComponentProps> = ({ data }) => {
  const [stickyHeader, setStickyHeader] = useState(false);

  const labels = useMemo(() => {
    return {
      location: data.location,
      careLabelInLocation: data.title,
      careDescription: data.description,
      topDoctorLabel: data.doctor_section_title || "Doctors",
      topClinicLabel: data.clinic_section_title || "Clinics",
      otherLocationsLabel: data.other_locations_section_title || "Other Locations",
    };
  }, [data]);

  return (
    <Wrapper>
      <CareHeader
        sticky={stickyHeader}
        className={cn(
          "sticky top-0 left-0 right-0",
          stickyHeader && "desktop:sticky desktop:top-0 desktop:left-0 desktop:right-0",
          !stickyHeader && "desktop:relative desktop:top-0 desktop:left-0 desktop:right-0",
        )}
      />

      <div className="bg-neutral-n0 flex flex-col gap-10 pb-4 desktop:gap-20 desktop:pb-20">
        <InView as="div" onChange={(inView) => setStickyHeader(!inView)}>
          <SectionHero
            title={labels.careLabelInLocation}
            description={labels.careDescription}
            imageUrl={data.image_url}
            imageAltText={data.image_alt_text || labels.careLabelInLocation}
          />
        </InView>

        <div className="flex flex-col gap-14 desktop:gap-20">
          {/* Top-Rated Doctors */}
          <SectionDoctorsTop
            location={labels.location}
            treatment={data.treatment}
            locationId={data.location_id}
            treatmentId={data.treatment_id}
            label={labels.topDoctorLabel}
            items={data.doctors}
          />

          {/* Top-Rated Clinics */}
          <SectionClinicsTop
            location={labels.location}
            treatment={data.treatment}
            locationId={data.location_id}
            treatmentId={data.treatment_id}
            label={labels.topClinicLabel}
            items={data.clinics}
          />

          <SectionFaq items={data.faqs} />

          {/* Other Locations */}
          <SectionOtherLocations label={labels.otherLocationsLabel} items={data.locations} />
        </div>
      </div>

      {stickyHeader && (
        <BottomAppBar className="flex flex-col gap-4 items-center">
          <Text variant="body2" className="font-semibold">
            Not sure where to start?
          </Text>
          <Button asChild variant="default" size="default" className="w-full">
            <a href="/care/video-call/schedule">Book a Care Navigator Call</a>
          </Button>
        </BottomAppBar>
      )}
    </Wrapper>
  );
};

export default DirectoryPageComponent;
