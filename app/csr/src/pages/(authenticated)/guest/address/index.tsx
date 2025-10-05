import { useAtom } from "jotai";
import { Suspense, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import { countryAtom, countryCodeAtom, currencyAtom, tokenAtom } from "@/atoms";
import { GuestAddressDesktop, GuestAddressMobile } from "@/components/guest/address";
import ShowIf from "@/components/show-if";
import { Breakpoints, useBreakpoint } from "@/hooks/use-breakpoint";
import type { Country } from "@/models";
import { useGetCountriesWithAccessToken } from "@/query/country/get-countries-with-access-token";

export function Component() {
  // Hooks
  const breakpoint = useBreakpoint();
  const navigate = useNavigate();

  // State
  const [token] = useAtom(tokenAtom);
  const [, setCountries] = useAtom(countryAtom);
  const [, setCurrencies] = useAtom(currencyAtom);
  const [, setCountryCodes] = useAtom(countryCodeAtom);

  // Query
  const getCountries = useGetCountriesWithAccessToken();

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

  useEffect(() => {
    fetchCountries();

    if (token.role === "user") {
      return navigate("/checkout", { replace: true });
    }
  }, []);

  return (
    <div>
      <ShowIf condition={breakpoint <= Breakpoints.sm}>
        <Suspense>
          <GuestAddressMobile />
        </Suspense>
      </ShowIf>
      <ShowIf condition={breakpoint > Breakpoints.sm}>
        <Suspense>
          <GuestAddressDesktop />
        </Suspense>
      </ShowIf>
    </div>
  );
}
