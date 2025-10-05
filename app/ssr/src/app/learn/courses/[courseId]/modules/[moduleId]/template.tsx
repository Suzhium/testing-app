"use client";

import { useApiGetCourseDetail } from "@/api/learn/courses";
import { useApiGetModuleDetail } from "@/api/learn/modules";
import Spin from "@/components/spin";
import { CourseDetailProvider, useCourseDetail } from "@/hooks/use-course-detail";
import { ModuleDetailProvider, useModuleDetail } from "@/hooks/use-module-detail";
import { useParams } from "next/navigation";
import { useEffect } from "react";

const Wrapper = ({ children }: { children: React.ReactNode }) => {
  const { courseId, moduleId } = useParams<{ courseId: string; moduleId: string }>();
  const { course, setCourse } = useCourseDetail();
  const { module, setModule } = useModuleDetail();

  const { data: dataCourse, isFetching: isFetchingCourse, isSuccess: isSuccessfullyLoadCourse } = useApiGetCourseDetail({ id: courseId });
  const {
    data: dataModule,
    isFetching: isFetchingModule,
    isSuccess: isSuccessfullyLoadModule,
  } = useApiGetModuleDetail({ id: moduleId, opts: { throwOnError: false } });

  useEffect(() => {
    if (isSuccessfullyLoadModule) setModule(dataModule.data);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isSuccessfullyLoadModule, dataModule]);

  useEffect(() => {
    if (isSuccessfullyLoadCourse) setCourse(dataCourse.data);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isSuccessfullyLoadCourse, dataCourse]);

  const isFetching = isFetchingCourse || isFetchingModule;

  if (isFetching) {
    return <Spin />;
  }

  if (!course || !module) return null;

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
