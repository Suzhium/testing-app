"use client";

import { useApiGetPillarList } from "@/api/learn/pillars";
import CarouselCourses from "@/app/learn/components/carousel-courses";
import CarouselModules from "@/app/learn/components/carousel-modules";
import NavbarDesktop from "@/components/navbar-desktop";
import Spin from "@/components/spin";
import { Text } from "@/components/ui/text";
import Wrapper from "@/components/wrapper";
import { usePillar } from "@/hooks/use-pillar";
import { type FC, Fragment, useEffect } from "react";

type LearnProps = {};

const Learn: FC<LearnProps> = () => {
  const { pillars, setPillars } = usePillar();

  const { data, isFetching, isSuccess } = useApiGetPillarList({ status: "PUBLISHED" });

  useEffect(() => {
    if (isSuccess) setPillars(data.data);

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isSuccess, data]);

  if (isFetching) {
    return <Spin />;
  }

  if (!pillars) return null;

  return (
    <Wrapper withMobileNavbar>
      <NavbarDesktop />

      <div className="w-full p-0 mx-auto space-y-16 max-w-7xl pb-[83px] desktop:py-12">
        <CarouselCourses />

        <section className="space-y-10 ">
          <div className="space-y-4 px-4 desktop:px-19">
            <div className="w-full desktop:w-[800px]">
              <Text variant="h3">Explore Our Free Modules</Text>
              <Text variant="body">Get a preview of our courses with expert tips and insights to help you feel confident and prepared.</Text>
            </div>
          </div>

          {pillars?.map((pillar) => (
            <Fragment key={pillar.name}>
              <CarouselModules pillar={pillar} />
            </Fragment>
          ))}
        </section>
      </div>
    </Wrapper>
  );
};

export default Learn;
