"use client";

import { useApiGetModuleDetail } from "@/api/learn/modules";
import Spin from "@/components/spin";
import { CourseDetailProvider } from "@/hooks/use-course-detail";
import { ModuleDetailProvider, useModuleDetail } from "@/hooks/use-module-detail";
import { useParams, useRouter } from "next/navigation";
import { useEffect } from "react";

const Wrapper = ({ children }: { children: React.ReactNode }) => {
  const router = useRouter();
  const { moduleId } = useParams<{ moduleId: string }>();
  const { module, setModule } = useModuleDetail();

  const { data, isFetching, isSuccess, isError } = useApiGetModuleDetail({ id: moduleId, opts: { throwOnError: false } });

  useEffect(() => {
    if (isSuccess) {
      setModule(data.data);
    }

    if (isError) {
      router.replace("/learn");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isSuccess, isError, data]);

  if (isFetching) {
    return <Spin />;
  }

  if (!module) return null;

  return children;
};

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <CourseDetailProvider>
      <ModuleDetailProvider>
        <Wrapper>{children}</Wrapper>
      </ModuleDetailProvider>
    </CourseDetailProvider>
  );
}
