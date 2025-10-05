export type TUserProfilePreferences = {
  SELECTED_COUNTRY: string;
  SELECTED_CURRENCY: string;
  SELECTED_LANGUAGE: string;
  SELECTED_PHONE_COUNTRY_CODE: string;
};

export type TUserProfile = {
  id: string;
  email: string;
  first_name: string;
  last_name: string;
  phone: string;
  profile_picture: string | null;
  dob: string;
  gender: string;
  verified: boolean;
  created_at: string;
  verify_at: string | null;
  interests: null;
  workspace_id: string;
  roles: string[];
  preferences: TUserProfilePreferences;
  phone_country_code: string;
};

export type TUserMembership = {
  membership_name: "FULL" | "SINGLE" | "CORPORATE" | "BASIC";
};

export type TCountry = {
  name: string;
  raw_code: {
    iso2: string;
    iso3: string;
  };
  code: string;
  currency: {
    code: string;
    name: string;
  };
  phone_code: string;
  is_geo_ip_match: boolean;
};
