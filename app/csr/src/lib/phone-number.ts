import allCountries from "@/lib/all-countries";

export const phoneNumberMap = {
  "62": 12,
  "81": 11,
  "60": 12,
  "63": 11,
  "82": 9,
  "65": 8,
  "66": 10,
  "673": 8,
  "855": 9,
  "852": 8,
  "856": 8,
  "95": 9,
  "670": 7,
  "84": 10,
};

export const phoneNumberCodes = ["62", "81", "60", "63", "82", "65", "66", "673", "855", "852", "856", "95", "670", "84"] as const;
export const allPhoneNumberCodes: Array<string> = allCountries.map((c) => c.phone_code);

export type iPhoneNumberCodes = "673" | "855" | "852" | "62" | "81" | "856" | "60" | "95" | "63" | "82" | "65" | "66" | "670" | "84";
