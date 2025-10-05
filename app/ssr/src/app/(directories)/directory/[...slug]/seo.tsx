import HideVisually from "@/components/hide-visually";
import { TDirectory } from "@/types/directories-directory";
import { type FC, Fragment } from "react";

type SeoProps = {
  data: TDirectory;
};

const Seo: FC<SeoProps> = ({ data }) => {
  const labels = {
    location: data.location,
    careLabelInLocation: data.title,
    careDescription: data.description,
    topDoctorLabel: data.doctor_section_title || "Doctors",
    topClinicLabel: data.clinic_section_title || "Clinics",
    otherLocationsLabel: data.other_locations_section_title || "Other Locations",
  };

  return (
    <HideVisually>
      <h1>{labels.careLabelInLocation}</h1>

      {data.doctors.length > 0 && (
        <section>
          <h2>{labels.topDoctorLabel}</h2>
          <ul>
            {data.doctors.map((doctor, idx) => {
              return <li key={`${doctor.id}-${idx}`}>{doctor.full_name}</li>;
            })}
          </ul>
        </section>
      )}

      {data.clinics.length > 0 && (
        <section>
          <h2>{labels.topClinicLabel}</h2>
          <ul>
            {data.clinics.map((clinic, idx) => {
              return <li key={`${clinic.id}-${idx}`}>{clinic.full_name}</li>;
            })}
          </ul>
        </section>
      )}

      {data.faqs.length > 0 &&
        data.faqs.map((faq, idx) => {
          return (
            // biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
            <Fragment key={`item-${idx}`}>
              <h2>{faq.question}</h2>
              <p>{faq.answer}</p>
            </Fragment>
          );
        })}
    </HideVisually>
  );
};

export default Seo;
