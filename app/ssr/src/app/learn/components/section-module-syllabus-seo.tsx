import { FC } from "react";

import { TLearnModuleWithStatus } from "@/types/learn";

interface SectionModuleSyllabusSeoProps {
  initialData?: TLearnModuleWithStatus;
}

const SectionModuleSyllabusSeo: FC<SectionModuleSyllabusSeoProps> = ({ initialData }) => {
  return (
    <div className="hidden">
      {(initialData?.chapters || []).map((chapter, index) => (
        <div key={`${chapter.id}-${index}`}>
          <div>Chapter {index + 1}</div>
          <div>{chapter.title}</div>
        </div>
      ))}
    </div>
  );
};

SectionModuleSyllabusSeo.displayName = "SectionModuleSyllabusSeo";

export default SectionModuleSyllabusSeo;
