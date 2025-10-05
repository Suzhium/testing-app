// INFO: `genders` are not used for clinics, but are kept for compatibility, since they are used for doctors  and the same filter component is used for both

import { TLanguage } from "./locale";

export type TFilterCategory = "treatments" | "languages" | "locations" | "genders";
export type TFilterCategoryKey = "treatment" | "lang" | "gender" | "loc";
export type TFilterItem = { id: string; label: string };
export type TFilterSelected = Array<TFilterSelectedItem>;
export type TFilterSelectedItem = TFilterItem & { category: TFilterCategory };
export type TFilterItemTreatment = TFilterItem;
export type TFilterItemLanguage = TFilterItem;
export type TFilterItemCountry = TFilterItem;

type TClinicGender = "MALE" | "FEMALE";
type TClinicAddress = {
  lat: number;
  lng: number;
  address: string;
  postal_code: string;
  country: string;
};
type TClinicOperatingHour = {
  day_of_week: number;
  open_time: string;
  close_time: string;
  open: boolean;
  timezone: string;
};
type TClinicFilterItem<T = string> = { value: T; label: string; lang?: TLanguage };
type TClinicLocationItem<T = string> = { value: T; label: string; lang?: TLanguage; country: string; city: string };
type TClinicFilter<T = string> = Array<TClinicFilterItem<T>>;
export type TClinic = {
  id: string;
  slug: string;
  full_name: string;
  image_url?: string;
  image_alt_text?: string;
  rating: number;
  review_count: number;
  short_bio: string;
  full_bio: string;
  treatments?: TClinicFilter<string>;
  languages?: TClinicFilter<string>;
  location?: TClinicLocationItem<string>;
  address: TClinicAddress;
  open_hours: Array<TClinicOperatingHour>;
  created_at: string;
  updated_at: string;
};

export type TClinicLegacyFilters = {
  gender: Array<TClinicGender>;
  location: Array<string>;

  genders: TClinicFilter;
  locations: TClinicFilter;
  treatments: Array<string> | TClinicFilter;
  languages: Array<string> | TClinicFilter;
};

export type TClinicFilters = Record<"genders" | "languages" | "locations" | "treatments", TClinicFilter>;
