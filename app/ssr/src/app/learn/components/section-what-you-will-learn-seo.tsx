import { FC } from "react";

import { TLearnCourse } from "@/types/learn";

interface SectionSyllabusSeoProps {
  initialData?: TLearnCourse;
}

const SectionSyllabusSeo: FC<SectionSyllabusSeoProps> = ({ initialData }) => {
  return (
    <div className="hidden">
      <div>
        <h4>What you will learn</h4>
        {initialData?.key_points?.map((point) => (
          <div key={point}>{point}</div>
        ))}
      </div>

      <div>
        <h4>Course Tags</h4>
        {initialData?.tags?.map((tag) => (
          <div key={tag}>{tag}</div>
        ))}
      </div>
    </div>
  );
};

SectionSyllabusSeo.displayName = "SectionSyllabusSeo";
export default SectionSyllabusSeo;
