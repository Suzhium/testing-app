import { FC } from "react";

import { TLearnModuleWithStatus } from "@/types/learn";

interface SectionModuleHeroSeoProps {
  initialData?: TLearnModuleWithStatus;
}

const SectionModuleHeroSeo: FC<SectionModuleHeroSeoProps> = ({ initialData }) => {
  return (
    <div className="hidden">
      <h1>{initialData?.title}</h1>
      <img src={initialData?.header_img_url} alt={initialData?.title} />
      <h3>{initialData?.description}</h3>
      <div>{initialData?.chapters?.length} Chapters</div>
    </div>
  );
};

SectionModuleHeroSeo.displayName = "SectionModuleHeroSeo";

export default SectionModuleHeroSeo;
