import { Suspense, lazy, useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import type { ModuleListType } from "@/atoms";
import Spin from "@/components/common/spin";
import ShowIf from "@/components/show-if";
import { Breakpoints, useBreakpoint } from "@/hooks/use-breakpoint";
import { useGetModules } from "@/query";
import { useGetModulesStatus } from "@/query/module/get-modules-status";

const ModulePillarsDesktop = lazy(() => import("@/components/learn/pillar/desktop/ModulePillars"));
const ModulePillarsMobile = lazy(() => import("@/components/learn/pillar/mobile/ModulePillars"));

export function Component() {
  const moduleLabels: { [key: string]: string } = {
    IN_PROGRESS: "Continue Learning",
    MENS_HEALTH: `Men's Health`,
    FEMALE_WELLNESS_HORMONAL_HEALTH: "Female Wellness & Hormonal Health",
    FERTILITY_FAMILY_PLANNING: "Fertility Health & Family Planning",
    PREGNANCY_PARENTING: "Pregnancy & Parenting",
    MENOPAUSE: "Menopause",
  };

  const { pillar } = useParams();
  const breakpoint = useBreakpoint();
  const getModules = useGetModules();
  const getModulesStatus = useGetModulesStatus();

  const [modules, setModules] = useState<ModuleListType>([]);

  useEffect(() => {
    fetchModules();
  }, []);

  const fetchModules = async () => {
    if (pillar === "IN_PROGRESS") {
      await getModulesStatus.mutateAsync({ status: pillar }).then((data) => setModules(data.data));
      return;
    }
    if (pillar) {
      await getModules.mutateAsync({ pillar }).then((data) => setModules(data.data));
    }
  };

  const moduleTitle = moduleLabels[pillar as string] as string;
  return (
    <div>
      <ShowIf condition={breakpoint > Breakpoints.sm}>
        <Suspense fallback={<Spin />}>
          <ModulePillarsDesktop title={moduleTitle} modules={modules} />
        </Suspense>
      </ShowIf>
      <ShowIf condition={breakpoint <= Breakpoints.sm}>
        <Suspense fallback={<Spin />}>
          <ModulePillarsMobile title={moduleTitle} modules={modules} />
        </Suspense>
      </ShowIf>
    </div>
  );
}
