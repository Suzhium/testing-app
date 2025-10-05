import { atomWithStorage } from "jotai/utils";

import allCountries from "@/constants/all-countries";
import { atomStorage } from "@/lib/jotai";

export interface ICountryCurrencyAtom {
  value: string;
  label: string;
}

export const countryAtom = atomWithStorage<ICountryCurrencyAtom[]>("countryAtom", [], atomStorage<ICountryCurrencyAtom[]>("local_storage"));

export const currencyAtom = atomWithStorage<ICountryCurrencyAtom[]>("currencyAtom", [], atomStorage<ICountryCurrencyAtom[]>("local_storage"));

export const countryCodeAtom = atomWithStorage<ICountryCurrencyAtom[]>("countryCodeAtom", [], atomStorage<ICountryCurrencyAtom[]>("local_storage"));

export const getCountryByCode = (code: string) => {
  return allCountries.find((country) => country.code === code) || null;
};
