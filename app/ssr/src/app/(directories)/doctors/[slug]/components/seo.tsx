import HideVisually from "@/components/hide-visually";
import { TDoctor } from "@/types/directories-doctors";
import type { FC } from "react";

type SeoProps = {
  data: TDoctor;
};

const Seo: FC<SeoProps> = ({ data }) => {
  return (
    <HideVisually>
      {/* Structured content */}
      <img src={data.image_url} alt={data.image_alt_text} />
      <h1>{data.full_name}</h1>
      {/*  */}
      <h2>Areas of Expertise</h2>
      <ul>
        {data.treatments?.map((specialty, index) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
          <li key={`${specialty}-${index}`}>{specialty.label}</li>
        ))}
      </ul>

      {/*  */}
      <h2>About</h2>
      <p>{data.full_bio}</p>

      {/* Languages */}
      {data.languages && data.languages.length > 0 && (
        <>
          <h2>Languages</h2>
          <ul>
            {data.languages.map((language, index) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
              <li key={`${language}-${index}`}>{language.label}</li>
            ))}
          </ul>
        </>
      )}

      {/* Experiences */}
      {data.experiences && data.experiences.length > 0 && (
        <>
          <h2>Experiences</h2>
          <ul>
            {data.experiences.map((experience, index) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
              <li key={`${experience}-${index}`}>{experience.title}</li>
            ))}
          </ul>
        </>
      )}

      {/* Qualifications */}
      {data.qualifications && data.qualifications.length > 0 && (
        <>
          <h2>Qualifications</h2>
          <ul>
            {data.qualifications.map((qualification, index) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
              <li key={`${qualification}-${index}`}>{qualification.name}</li>
            ))}
          </ul>
        </>
      )}

      {/* Appointments */}
      {data.appointments && data.appointments.length > 0 && (
        <>
          <h2>Appointments</h2>
          <ul>
            {data.appointments.map((appointment, index) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
              <li key={`${appointment}-${index}`}>{appointment.title}</li>
            ))}
          </ul>
        </>
      )}

      {/* Awards */}
      {data.awards && data.awards.length > 0 && (
        <>
          <h2>Awards</h2>
          <ul>
            {data.awards.map((award, index) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
              <li key={`${award}-${index}`}>{award.name}</li>
            ))}
          </ul>
        </>
      )}

      {/*  */}
      <h2>Location</h2>
      <p>{data.location?.label}</p>
    </HideVisually>
  );
};

export default Seo;
