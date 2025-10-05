import { FC } from "react";

import { TLearnCourse } from "@/types/learn";

interface SectionWhyPeopleTrustSeoProps {
  initialData?: TLearnCourse;
}

const SectionWhyPeopleTrustSeo: FC<SectionWhyPeopleTrustSeoProps> = ({ initialData }) => {
  return (
    <div className="hidden">
      <h4>Why People Trust Zora</h4>

      <ol>
        {initialData?.testimonials?.map((testimonial) => (
          <li key={testimonial.id}>
            <h5 aria-label="Name"> {testimonial.author_name}</h5>
            <p aria-label="Testimony"> {testimonial.content}</p>
            <p aria-label="Title">{testimonial.author_title}</p>
            <p aria-label="PeopleAge">{testimonial.author_age} years old</p>
          </li>
        ))}
      </ol>
    </div>
  );
};

SectionWhyPeopleTrustSeo.displayName = "SectionWhyPeopleTrustSeo";
export default SectionWhyPeopleTrustSeo;
