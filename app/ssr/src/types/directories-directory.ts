import { TClinic } from "@/types/directories-clinics";
import { TDoctor } from "@/types/directories-doctors";

export type TDirectoryListItem = {
  id: string;
  template_id: string;
  location_id: string;
  location: string;
  location_type: string;
  slug: string;
  updated_at: string;
};

export type TDirectory = {
  id: string;
  template_id: string;
  location_id: string;
  location: string;
  location_type: string;
  title: string;
  image_url?: string;
  image_alt_text?: string;
  treatment_id: string;
  treatment: string;
  description: string;
  doctor_section_title: string;
  clinic_section_title: string;
  other_locations_section_title?: string;
  lang: string;
  slug: string;
  clinics: Array<TClinic>; // TODO Check with BE, whether it is using the same type as TClinic
  doctors: Array<TDoctor>; // TODO Check with BE, whether it is using the same type as TDoctor
  faqs: Array<TDirectoryFaq>;
  locations: Array<TDirectoryLocation>;
  status: "PUBLISHED";
  updated_at: string;
};

export type TDirectoryFaq = {
  question: string;
  answer: string;
};

export type TDirectoryLocation = {
  id: string;
  name: string;
  image_url: string;
  image_alt_text: string;
  slug?: string;
};
