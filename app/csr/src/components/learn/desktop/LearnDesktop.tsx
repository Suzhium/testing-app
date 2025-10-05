import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import type { Modules, moduleCategories } from "@/atoms";
import { ModuleDrawer, ModuleList } from "@/components/learn/desktop";
import { useGetModuleDetail } from "@/query/module/module-detail";

import styles from "./Learn.module.scss";

interface moduleDetail {
  id: string;
  title: string;
  description: string;
  header_img_url: string;
  status: string;
  is_free: boolean;
  chapters: {
    id: string;
    chapter: number;
    progress: number;
    title: string;
    is_free: boolean;
  }[];
}

const moduleList: moduleCategories[] = [
  "IN_PROGRESS",
  "FERTILITY_FAMILY_PLANNING",
  "MENOPAUSE",
  "MENS_HEALTH",
  "FEMALE_WELLNESS_HORMONAL_HEALTH",
  "PREGNANCY_PARENTING",
];

interface LearnProps {
  modules: Modules;
}

export default function LearnDesktop({ modules }: LearnProps) {
  const [searchParams, setSearchParams] = useSearchParams();

  const getModuleDetail = useGetModuleDetail();
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);
  const [moduleDetail, setModuleDetail] = useState<moduleDetail>({
    id: "",
    title: "",
    description: "",
    header_img_url: "",
    status: "",
    is_free: false,
    chapters: [
      {
        id: "",
        chapter: 0,
        progress: 0,
        title: "",
        is_free: false,
      },
    ],
  });

  const openDrawer = async (id: string) => {
    await getModuleDetail.mutateAsync({ id: id }).then((response) => setModuleDetail(response.data));
    setIsDrawerOpen(true);
  };

  const handleOpenDetail = (id: string) => {
    searchParams.set("module_id", id);
    setSearchParams(searchParams);
    openDrawer(id);
  };

  const handleCloseDrawer = () => {
    setIsDrawerOpen(false);
    searchParams.set("module_id", "");
    setSearchParams(searchParams);
    setModuleDetail({
      id: "",
      title: "",
      description: "",
      header_img_url: "",
      status: "",
      is_free: false,
      chapters: [
        {
          id: "",
          chapter: 0,
          progress: 0,
          title: "",
          is_free: false,
        },
      ],
    });
  };

  useEffect(() => {
    if (searchParams.get("module_id")) {
      openDrawer(searchParams.get("module_id") || "");
    }
  }, []);

  return (
    <div className={styles.learn}>
      <ModuleDrawer isOpen={isDrawerOpen} moduleDetail={moduleDetail} onToggleDrawer={handleCloseDrawer} />
      <span className={styles.learn__title}>Get to know your body better</span>
      <div className={styles.learn__modules}>
        {moduleList.map((module) => (
          <ModuleList key={module} moduleTitle={module} modules={modules[module] || []} onSelectModule={handleOpenDetail} />
        ))}
      </div>
    </div>
  );
}
