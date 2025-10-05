"use client";

import { useApiGetUserProfile, useApiMutateUserProfile } from "@/api/user/profile";
import { IUserAtom, tokenAtom, userAtom } from "@/atoms";
import Container from "@/components/container";
import HeaderMobile from "@/components/header-mobile";
import { Icon } from "@/components/icon";
import { Option, OptionTitle } from "@/components/option";
import { SearchBar } from "@/components/search-bar";
import Spin from "@/components/spin";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import Wrapper from "@/components/wrapper";
import allCountries from "@/constants/all-countries";
import { useAtom } from "jotai";
import { useRouter } from "next/navigation";
import { type FC, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

type AccountCountryPageProps = {};

const AccountCountryPage: FC<AccountCountryPageProps> = () => {
  const router = useRouter();
  const [user, setUser] = useAtom(userAtom);
  const [_token] = useAtom(tokenAtom);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selected, setSelected] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isClientReady, setIsClientReady] = useState(false);

  const { data: dataUserProfile, isSuccess: isSuccessfullyLoadUserProfile, refetch } = useApiGetUserProfile({ opts: { enabled: false } });
  const { mutateAsync } = useApiMutateUserProfile({});

  const [selectedCountry] = useMemo(() => {
    return [allCountries.find((country) => country.code === selected)];
  }, [selected]);

  // Filter options based on search query (case-insensitive)
  const options = useMemo(
    () =>
      allCountries
        .map((country) => ({
          label: country.name,
          value: country.code,
        }))
        .filter((option) => option.label.toLowerCase().includes(searchQuery.toLowerCase())),
    [searchQuery],
  );

  const handleSave = async () => {
    if (selected && selected !== user.preferences.SELECTED_COUNTRY && selectedCountry) {
      setIsLoading(true);

      // TODO: Currently, guest user are not able to change their country.
      // If we want to allow guest users to change their country without hitting the API,
      // we can uncomment the following code block, but however, this will not persist the change in the backend.
      // The app will still use the default country for guest users from the API.

      // if (token.role === "guest") {
      //   console.log("Updating user atom directly for guest user");
      //   await setUser(async (prev): Promise<IUserAtom> => {
      //     const resolvedData = await Promise.resolve(prev);

      //     return {
      //       ...resolvedData,
      //       preferences: {
      //         ...resolvedData.preferences,
      //         SELECTED_COUNTRY: selected,
      //         SELECTED_CURRENCY: selectedCountry?.currency.code,
      //         SELECTED_PHONE_COUNTRY_CODE: selectedCountry?.phone_code,
      //       },
      //     };
      //   });

      //   setIsLoading(false);
      //   return toast.success("Country updated successfully", { duration: 5000 });
      // }

      const promise = Promise.all([
        // new Promise((resolve) => setTimeout(resolve, 300)),
        mutateAsync({ preferences: { SELECTED_COUNTRY: selected } }),
      ]);

      toast.promise(promise, {
        loading: "Saving...",
        success: async () => {
          await refetch();

          setIsLoading(false);
          return { duration: 5000, message: "Country updated successfully" };
        },
        error: () => {
          setIsLoading(false);
          return { duration: 5000, message: "Country update failed. Please try again later." };
        },
      });
    }
  };

  useEffect(() => {
    setSelected(user.preferences.SELECTED_COUNTRY);

    // Set the client ready state to true after the initial render
    setIsClientReady(true);
  }, [user.preferences.SELECTED_COUNTRY]);

  useEffect(() => {
    if (selected !== user.preferences.SELECTED_COUNTRY) handleSave();
  }, [selected]);

  useEffect(() => {
    if (isSuccessfullyLoadUserProfile) {
      setUser(dataUserProfile?.data as unknown as IUserAtom);
    }
  }, [isSuccessfullyLoadUserProfile, dataUserProfile]);

  if (!isClientReady) {
    return <Spin />;
  }

  return (
    <Wrapper withDesktopNavbar>
      <HeaderMobile
        hideBackButton
        title="Select Country"
        right={
          <Button
            variant="icon"
            size="icon_sm"
            onClick={() => {
              // Navigate back to the previous page
              if (window.history.length > 1) router.back();
              // Redirect to the fallback route (e.g., accounts) if no history is available
              else router.push("/");
            }}
          >
            <Icon size="md">close</Icon>
          </Button>
        }
      />

      <Container className="px-4 pb-4 desktop:px-19 desktop:py-15">
        <div className="space-y-6 relative pt-20 desktop:pt-0">
          <Text variant="h4" className="hidden desktop:block">
            Select Country
          </Text>

          <div className="fixed desktop:hidden top-16 left-0 right-0 bg-neutral-n0 pt-4 pb-4 px-4 z-10">
            <SearchBar
              mode="clearable"
              disabled={isLoading}
              value={searchQuery}
              onChange={(e) => setSearchQuery((e.target as HTMLInputElement).value)}
              onClear={() => setSearchQuery("")}
              placeholder="Search country/region"
            />
          </div>

          <div className="hidden desktop:grid grid-cols-1 desktop:grid-cols-2 gap-4 desktop:gap-5">
            <SearchBar
              mode="clearable"
              disabled={isLoading}
              value={searchQuery}
              onChange={(e) => setSearchQuery((e.target as HTMLInputElement).value)}
              onClear={() => setSearchQuery("")}
              placeholder="Search country/region"
            />
          </div>

          <div className="grid grid-cols-1 desktop:grid-cols-4 gap-4 desktop:gap-5">
            {options.map((option) => (
              <div key={option.value}>
                <Option
                  active={selected === option.value}
                  disabled={isLoading}
                  onClick={() => {
                    setSelected(option.value);
                  }}
                >
                  <OptionTitle title={option.label} className="line-clamp-1">
                    {option.label}
                  </OptionTitle>
                </Option>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Wrapper>
  );
};

export default AccountCountryPage;
