import { atomWithStorage } from "jotai/utils";

import { atomStorage } from "@/lib/jotai";

export interface IUserAtom {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  profilePicture: string | null;
  dob: string;
  gender: string;
  verified: boolean;
  createadAt: string;
  interests: string[];
  isInitialized: boolean;
  phone_country_code: string;
  preferences: {
    SELECTED_COUNTRY: string;
    SELECTED_CURRENCY: string;
    SELECTED_LANGUAGE: string;
    SELECTED_PHONE_COUNTRY_CODE: string;
  };
}

export const userAtom = atomWithStorage<IUserAtom>(
  "user",
  {
    id: "",
    email: "",
    firstName: "",
    lastName: "",
    phone: "",
    profilePicture: null,
    dob: "",
    gender: "",
    verified: false,
    createadAt: "",
    interests: [],
    isInitialized: false,
    phone_country_code: "",
    preferences: {
      SELECTED_COUNTRY: "",
      SELECTED_CURRENCY: "",
      SELECTED_LANGUAGE: "",
      SELECTED_PHONE_COUNTRY_CODE: "",
    },
  },
  atomStorage<IUserAtom>("local_storage"),
);
