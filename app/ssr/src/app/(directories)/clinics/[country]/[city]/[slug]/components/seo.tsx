import HideVisually from "@/components/hide-visually";
import { TClinic } from "@/types/directories-clinics";
import type { FC } from "react";

type SeoProps = {
  data: TClinic;
};

const Seo: FC<SeoProps> = ({ data }) => {
  const address = [data.address.address, data.address.postal_code, data.address.country].filter(Boolean).join(", ");

  return (
    <HideVisually>
      {/* Structured content */}
      <img src={data.image_url} alt={data.image_alt_text} />
      <h1>{data.full_name}</h1>

      <h2>About</h2>
      <p>{data.full_bio}</p>

      <h2>Address</h2>
      <p>{address}</p>

      <h2>Areas of Expertise</h2>
      <ul>
        {data.treatments?.map((specialty, index) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
          <li key={`${specialty}-${index}`}>{specialty.label}</li>
        ))}
      </ul>

      {data.treatments && (
        <>
          <h2>Languages</h2>
          <ul>
            {data.treatments?.map((language, index) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
              <li key={`${language}-${index}`}>{language.label}</li>
            ))}
          </ul>
        </>
      )}

      {data.languages && (
        <>
          <h2>Languages</h2>
          <ul>
            {data.languages?.map((language, index) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
              <li key={`${language}-${index}`}>{language.label}</li>
            ))}
          </ul>
        </>
      )}

      <h2>Location</h2>
      <p>{data.location?.label}</p>
    </HideVisually>
  );
};

export default Seo;
