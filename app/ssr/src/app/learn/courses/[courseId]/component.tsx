"use client";

import { useParams } from "next/navigation";
import { FC, useEffect, useState } from "react";

import { useApiGetCourseDetail } from "@/api/learn/courses";
import SectionResources from "@/app/learn/components/section-resources";
import HeaderMobile from "@/components/header-mobile";
import SectionFeaturedIn from "@/components/learn/section-featured-in";
import NavbarDesktop from "@/components/navbar-desktop";
import Wrapper from "@/components/wrapper";
import { CourseDetailProvider, useCourseDetail } from "@/hooks/use-course-detail";
import { TLearnCourse } from "@/types/learn";
import ButtonCourseStart from "../../components/button-course-start";
import SectionGetAccess from "../../components/section-get-access";
import SectionHero from "../../components/section-hero";
import SectionHeroSeo from "../../components/section-hero-seo";
import SectionSyllabus from "../../components/section-syllabus";
import SectionSyllabusSeo from "../../components/section-syllabus-seo";
import SectionWhatYouWillLearn from "../../components/section-what-you-will-learn";
import SectionWhatYouWillLearnSeo from "../../components/section-what-you-will-learn-seo";
import SectionWhyPeopleTrust from "../../components/section-why-people-trust";
import SectionWhyPeopleTrustSeo from "../../components/section-why-people-trust-seo";

interface CourseDetailProps {
  initialData?: TLearnCourse;
}

const CourseDetailContent: FC<CourseDetailProps> = ({ initialData }) => {
  // Hooks
  const { courseId } = useParams<{ courseId: string }>();

  // State
  const [isTitleInView, setIsTitleInView] = useState(true);
  const [isCtaInView, setIsCtaInView] = useState(true);
  const { course, setCourse } = useCourseDetail();

  // Query
  const { data, isSuccess } = useApiGetCourseDetail({ id: courseId });

  useEffect(() => {
    if (isSuccess) setCourse(data.data);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isSuccess, data]);

  return (
    <Wrapper>
      <NavbarDesktop />
      {!isTitleInView && <HeaderMobile className="desktop:hidden" title={course?.name} />}
      <SectionHeroSeo initialData={initialData} />
      <SectionHero onTitleViewChange={(inView) => setIsTitleInView(inView)} onCtaViewChange={(inView) => setIsCtaInView(inView)} />
      <SectionFeaturedIn />
      <SectionWhatYouWillLearnSeo initialData={initialData} />
      <SectionWhatYouWillLearn />
      <div className="bg-neutral-n200">
        <div className="w-full px-4 mx-auto max-w-7xl py-15 desktop:px-19 desktop:py-15">
          <div className="grid grid-cols-1 gap-12 desktop:grid-cols-12">
            <div className="col-span-1 desktop:col-span-7">
              <SectionSyllabusSeo initialData={initialData} />
              <SectionSyllabus />
            </div>

            <div className="col-span-1 desktop:col-span-5 space-y-12">
              <SectionResources />

              {!["ACTIVE"].includes(course?.subscription_status ?? "") && (
                <div>
                  <SectionWhyPeopleTrustSeo initialData={initialData} />
                  <SectionWhyPeopleTrust />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {!["ACTIVE", "CANCELLED"].includes(course?.subscription_status ?? "") && <SectionGetAccess />}

      {!isCtaInView && (
        <div className="sticky desktop:hidden bottom-0 px-4 py-5 bg-neutral-n0 shadow-[0px_-5px_15px_-3px_rgba(0,_0,_0,_0.1)]">
          <ButtonCourseStart />
        </div>
      )}
    </Wrapper>
  );
};

const CourseDetail: FC<CourseDetailProps> = (props) => {
  return (
    <CourseDetailProvider initialData={props.initialData}>
      <CourseDetailContent {...props} />
    </CourseDetailProvider>
  );
};

export default CourseDetail;
