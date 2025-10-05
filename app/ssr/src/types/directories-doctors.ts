import { TLanguage } from "./locale";

export type TFilterCategory = "treatments" | "languages" | "locations" | "genders";
export type TFilterCategoryKey = "treatment" | "lang" | "gender" | "loc";
export type TFilterItem = { id: string; label: string };
export type TFilterSelected = Array<TFilterSelectedItem>;
export type TFilterSelectedItem = TFilterItem & { category: TFilterCategory };
export type TFilterItemTreatment = TFilterItem;
export type TFilterItemLanguage = TFilterItem;
export type TFilterItemCountry = TFilterItem;

type TDoctorGender = "MALE" | "FEMALE";
type TDoctorExperience = {
  lang: string;
  country: string;
  title: string;
  organisation: string;
  image_url: string;
  start_year: string;
  end_year: string;
};
type TDoctorQualification = { lang: string; name: string; institution: string; image_url: string; year_attained: string };
type TDoctorAppointment = { lang: string; title: string; organisation: string; image_url: string; status: string };
type TDoctorAward = { lang: string; name: string; issuing_organisation: string; image_url: string; year_issued: string };
type TDoctorFilterItem<T = string> = { value: T; label: string; lang?: TLanguage };
type TDoctorFilter<T = string> = Array<TDoctorFilterItem<T>>;
export type TDoctor = {
  id: string;
  slug: string;
  full_name: string;
  image_url: string;
  image_alt_text: string;
  years_of_experience: string;
  gender?: TDoctorFilterItem<TDoctorGender>;
  location?: TDoctorFilterItem<string>;
  languages?: TDoctorFilter<string>;
  short_bio: string;
  full_bio: string;
  treatments?: TDoctorFilter<string>;
  experiences?: Array<TDoctorExperience>;
  qualifications?: Array<TDoctorQualification>;
  appointments?: Array<TDoctorAppointment>;
  awards?: Array<TDoctorAward>;
  limit: {
    is_limited: boolean;
    quota: number;
    remaining: number;
    reset_at: string;
  };
  created_at: string;
  updated_at: string;
};

export type TDoctorLegacyFilters = {
  gender: Array<TDoctorGender>;
  location: Array<string>;

  genders: TDoctorFilter;
  locations: TDoctorFilter;
  treatments: Array<string> | TDoctorFilter;
  languages: Array<string> | TDoctorFilter;
};

export type TDoctorFilters = Record<"genders" | "languages" | "locations" | "treatments", TDoctorFilter>;
