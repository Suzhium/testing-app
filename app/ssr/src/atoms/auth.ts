import { atomWithStorage } from "jotai/utils";
import { v4 as uuidv4, v7 as uuidv7 } from "uuid";

import { atomStorage } from "@/lib/jotai";

export type IRole = "user" | "guest" | null;

export interface ITokenAtom {
  accessToken: string | null;
  refreshToken: string | null;
  expiresAt: string | null;
  issuedAt: string | null;
  isAuthenticated: boolean | null;
  isInitialized: boolean;
  role: IRole;
}

export const tokenAtom = atomWithStorage<ITokenAtom>(
  "token",
  {
    isAuthenticated: false,
    accessToken: null,
    refreshToken: null,
    expiresAt: null,
    issuedAt: null,
    isInitialized: false,
    role: null,
  },
  atomStorage<ITokenAtom>("cookie"),
);

export interface IRegisterAtom {
  email: string;
  password: string;
  token: string;
  country: string;
  first_name: string;
  last_name: string;
  gender: string;
  dob: string;
  phone_number: string;
  phone_country_code: string;
}

export const registerAtom = atomWithStorage<IRegisterAtom>(
  "register",
  {
    email: "",
    password: "",
    token: "",
    country: "",
    first_name: "",
    last_name: "",
    gender: "",
    dob: "",
    phone_number: "",
    phone_country_code: "",
  },
  atomStorage<IRegisterAtom>("cookie"),
);

export const generateBrowserId = () => `${uuidv4()}-${uuidv7()}`;

export const browserIdAtom = atomWithStorage<string>("browserId", generateBrowserId(), atomStorage<string>("cookie"));
