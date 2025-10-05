import { FC } from "react";

import { TLearnCourse } from "@/types/learn";

interface SectionHeroSeoProps {
  initialData?: TLearnCourse;
}

const SectionHeroSeo: FC<SectionHeroSeoProps> = ({ initialData }) => {
  return (
    <div className="hidden">
      <h1>{initialData?.name}</h1>
      <img src={initialData?.images?.header_image} alt={initialData?.name} />
      <h3>{initialData?.description}</h3>

      <div>
        <p>Price</p>

        {initialData?.prices?.map((price) => (
          <div key={price.country}>
            <p>{price.country_code}</p>
            <p>{price.price}</p>
            <p>{price.currency}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

SectionHeroSeo.displayName = "SectionHeroSeo";
export default SectionHeroSeo;
