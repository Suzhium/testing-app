import { useAtom } from "jotai";
import { Suspense, lazy } from "react";

import { addressAtom } from "@/atoms/address";
import { countryAtom, countryCodeAtom, currencyAtom } from "@/atoms/country";
import { languageAtom } from "@/atoms/language";
import { Async } from "@/components/async";
import Spin from "@/components/common/spin";
import ShowIf from "@/components/show-if";
import { Breakpoints, useBreakpoint } from "@/hooks/use-breakpoint";
import type { Country } from "@/models";
import { useGetAddress } from "@/query/address/get-address";
import { useGetCountriesWithAccessToken } from "@/query/country/get-countries-with-access-token";
import { useGetLanguages } from "@/query/language/get-language";

const AccountDesktop = lazy(() => import("@/components/account/desktop/AccountDesktop"));
const AccountMobile = lazy(() => import("@/components/account/mobile/AccountMobile"));

export function Component() {
  const breakpoint = useBreakpoint();
  const getCountries = useGetCountriesWithAccessToken();
  const getLanguages = useGetLanguages();
  const getAddresses = useGetAddress();
  const [, setCountries] = useAtom(countryAtom);
  const [, setCurrencies] = useAtom(currencyAtom);
  const [, setLanguages] = useAtom(languageAtom);
  const [, setCountryCodes] = useAtom(countryCodeAtom);
  const [, setAddresses] = useAtom(addressAtom);

  const fetchCountries = async () => {
    const countries = (await getCountries.mutateAsync()).data || [];
    setCountries(
      countries.map((country: Country) => ({
        value: country.code,
        label: country.name,
      })),
    );

    setCurrencies(
      countries.map((country: Country) => ({
        value: country.currency.code,
        label: country.currency.name,
      })),
    );

    setCountryCodes(
      countries.map((country: Country) => ({
        label: `+${country.phone_code}`,
        value: country.phone_code,
      })),
    );
  };

  const fetchLanguages = async () => {
    const languages = (await getLanguages.mutateAsync()).data || {};

    setLanguages(
      Object.entries(languages).map(([key, value]) => ({
        label: key,
        value: value as string,
      })),
    );
  };

  const fetchAddresses = async () => {
    const address = (await getAddresses.mutateAsync({})).data || [];
    if (address) {
      setAddresses(address);
    }
  };

  const init = async () => {
    await Promise.all([fetchCountries(), fetchLanguages(), fetchAddresses()]);
  };

  return (
    <Async request={init} skeleton={<Spin />}>
      <ShowIf condition={breakpoint > Breakpoints.sm}>
        <Suspense fallback={<Spin />}>
          <AccountDesktop />
        </Suspense>
      </ShowIf>
      <ShowIf condition={breakpoint <= Breakpoints.sm}>
        <Suspense fallback={<Spin />}>
          <AccountMobile />
        </Suspense>
      </ShowIf>
    </Async>
  );
}
