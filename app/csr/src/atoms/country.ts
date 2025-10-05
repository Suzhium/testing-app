import { atomWithStorage } from "jotai/utils";

import { atomStorage } from "@/lib/jotai";

export interface ICountryCurrencyAtom {
  value: string;
  label: string;
}

export const countryAtom = atomWithStorage<ICountryCurrencyAtom[]>("countryAtom", [], atomStorage<ICountryCurrencyAtom[]>("local_storage"));

export const currencyAtom = atomWithStorage<ICountryCurrencyAtom[]>("currencyAtom", [], atomStorage<ICountryCurrencyAtom[]>("local_storage"));

export const countryCodeAtom = atomWithStorage<ICountryCurrencyAtom[]>("countryCodeAtom", [], atomStorage<ICountryCurrencyAtom[]>("local_storage"));
