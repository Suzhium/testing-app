import { useAtom } from "jotai";
import { Suspense, lazy, useEffect } from "react";

import { moduleAtom } from "@/atoms";
import Spin from "@/components/common/spin";
import ShowIf from "@/components/show-if";
import { Breakpoints, useBreakpoint } from "@/hooks/use-breakpoint";
import { useGetModules } from "@/query/module/get-modules";
import { useGetModulesStatus } from "@/query/module/get-modules-status";

const LearnDesktop = lazy(() => import("@/components/learn/desktop/LearnDesktop"));
const LearnMobile = lazy(() => import("@/components/learn/mobile/LearnMobile"));

export const pillars = [
  { key: "IN_PROGRESS", status: "IN_PROGRESS", pillar: "" },
  {
    key: "FERTILITY_FAMILY_PLANNING",
    status: "",
    pillar: "FERTILITY_FAMILY_PLANNING",
  },
  { key: "MENOPAUSE", status: "", pillar: "MENOPAUSE" },
  { key: "MENS_HEALTH", status: "", pillar: "MENS_HEALTH" },
  {
    key: "FEMALE_WELLNESS_HORMONAL_HEALTH",
    status: "",
    pillar: "FEMALE_WELLNESS_HORMONAL_HEALTH",
  },

  { key: "PREGNANCY_PARENTING", status: "", pillar: "PREGNANCY_PARENTING" },
];

export function Component() {
  const [module, setModule] = useAtom(moduleAtom);
  const getModules = useGetModules();
  const getModulesStatus = useGetModulesStatus();
  useEffect(() => {
    getAllModules();
  }, []);

  const getAllModules = async () => {
    const results = await Promise.all(
      pillars.map(({ status, pillar }) => (status !== "" ? getModulesStatus.mutateAsync({ status }) : getModules.mutateAsync({ pillar }))),
    );
    const modulesData = pillars.reduce(
      (acc, cur, index) => {
        acc[cur.key] = results[index].data;
        return acc;
      },
      {} as Record<string, unknown>,
    );

    setModule({
      ...module,
      modules: modulesData,
    });
  };

  const breakpoint = useBreakpoint();
  return (
    <div>
      <ShowIf condition={breakpoint > Breakpoints.sm}>
        <Suspense fallback={<Spin />}>
          <LearnDesktop modules={module.modules} />
        </Suspense>
      </ShowIf>
      <ShowIf condition={breakpoint <= Breakpoints.sm}>
        <Suspense fallback={<Spin />}>
          <LearnMobile modules={module.modules} />
        </Suspense>
      </ShowIf>
    </div>
  );
}
