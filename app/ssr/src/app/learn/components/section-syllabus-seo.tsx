import { FC } from "react";

import { TLearnCourse } from "@/types/learn";

interface SectionSyllabusSeoProps {
  initialData?: TLearnCourse;
}

const SectionSyllabusSeo: FC<SectionSyllabusSeoProps> = ({ initialData }) => {
  return (
    <div className="hidden">
      <h4>Course Syllabus</h4>

      {initialData?.modules?.map((module, moduleIndex) => (
        <div key={`${module.id}-${moduleIndex}`}>
          <h5>{module.title}</h5>
          <p>{module.description}</p>

          <h5> Chapters</h5>
          <ol>
            {module.chapters?.map((chapter, chapterIndex) => (
              <li key={`${chapter.id}-${chapterIndex}`}>
                <h6>{chapter.title}</h6>
                <p>{chapter.description}</p>
              </li>
            ))}
          </ol>
        </div>
      ))}
    </div>
  );
};

SectionSyllabusSeo.displayName = "SectionSyllabusSeo";
export default SectionSyllabusSeo;
