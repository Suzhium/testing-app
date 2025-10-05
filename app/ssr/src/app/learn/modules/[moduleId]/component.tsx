"use client";

import { useParams, useRouter } from "next/navigation";
import { FC, useEffect, useState } from "react";

import { useApiGetModuleDetail } from "@/api/learn/modules";
import HeaderMobile from "@/components/header-mobile";
import { Icon } from "@/components/icon";
import NavbarDesktop from "@/components/navbar-desktop";
import { Button } from "@/components/ui/button";
import Wrapper from "@/components/wrapper";
import { CourseDetailProvider } from "@/hooks/use-course-detail";
import { ModuleDetailProvider, useModuleDetail } from "@/hooks/use-module-detail";
import { TLearnModuleWithStatus } from "@/types/learn";
import Link from "next/link";
import SectionModuleHero from "../../components/section-module-hero";
import SectionModuleHeroSeo from "../../components/section-module-hero-seo";
import SectionModuleSyllabus from "../../components/section-module-syllabus";
import SectionModuleSyllabusSeo from "../../components/section-module-syllabus-seo";

interface ModuleDetailProps {
  initialData?: TLearnModuleWithStatus;
}

const ModuleDetailContent: FC<ModuleDetailProps> = ({ initialData }) => {
  // Hooks
  const router = useRouter();
  const { moduleId } = useParams<{ moduleId: string }>();

  // State
  const { module, setModule } = useModuleDetail();
  const [isTitleInView, setIsTitleInView] = useState(true);
  const [, setIsCtaInView] = useState(true);

  // Query
  const { data, isSuccess, isError } = useApiGetModuleDetail({ id: moduleId, opts: { throwOnError: false } });

  useEffect(() => {
    if (isSuccess) {
      setModule(data.data);
    }

    if (isError) {
      router.replace("/learn");
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isSuccess, isError, data]);

  return (
    <Wrapper>
      <NavbarDesktop />

      {!isTitleInView && <HeaderMobile className="desktop:hidden" title={module?.title || ""} />}

      <div className="relative mx-auto max-w-7xl">
        <div className="hidden desktop:block absolute top-0 left-0">
          <Button asChild variant="icon" size="icon_default">
            <Link href="/learn">
              <Icon size="xl">arrow_left_alt</Icon>
            </Link>
          </Button>
        </div>

        <div className="w-full desktop:max-w-[681px] desktop:mt-[60px] mx-auto">
          <SectionModuleHeroSeo initialData={initialData} />
          <SectionModuleHero
            title={module?.title ?? ""}
            description={module?.description ?? ""}
            headerImageUrl={module?.header_img_url ?? ""}
            onTitleViewChange={(inView) => setIsTitleInView(inView)}
            onCtaViewChange={(inView) => setIsCtaInView(inView)}
          />
          <SectionModuleSyllabusSeo initialData={initialData} />
          <SectionModuleSyllabus source="module" chapters={module?.chapters || []} />
        </div>
      </div>
    </Wrapper>
  );
};

const ModuleDetail: FC<ModuleDetailProps> = (props) => {
  return (
    <CourseDetailProvider>
      <ModuleDetailProvider initialData={props.initialData}>
        <ModuleDetailContent {...props} />
      </ModuleDetailProvider>
    </CourseDetailProvider>
  );
};

export default ModuleDetail;
