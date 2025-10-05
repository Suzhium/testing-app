"use client";
import { useApiGetPillarList } from "@/api/learn/pillars";
import Spin from "@/components/spin";
import { usePillar } from "@/hooks/use-pillar";
import { useEffect } from "react";

export default function Template({ children }: { children: React.ReactNode }) {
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

  return children;
}
