"use client";

import { ITokenAtom, getCountryByCode, tokenAtom, userAtom } from "@/atoms";
import HeaderMobile from "@/components/header-mobile";
import HeaderMobileTitle from "@/components/header-mobile-title";
import { Icon } from "@/components/icon";
import { Text } from "@/components/ui/text";
import Wrapper from "@/components/wrapper";
import { getStorage } from "@/lib/jotai";
import { cn } from "@/lib/utils";
import { useAtom } from "jotai";
import { useRouter } from "next/navigation";
import { type FC, useEffect, useState } from "react";
import CardNavItem from "./card-nav-item";
import CardNavItemSmall from "./card-nav-item-small";
import CardNavListItem from "./card-nav-list-item";
import { NAVS_ITEMS_ACCOUNT_SETTING, NAVS_PRIMARY, NAVS_QUATERNARY, NAVS_SECONDARY, NAVS_TERTIARY, TMenuItem, TMenuStep } from "./consts";

type AccountPageProps = {
  section: string | null;
};

const AccountMobilePage: FC<AccountPageProps> = ({ section }) => {
  const router = useRouter();
  const [mobileStep, setMobileStep] = useState<TMenuStep>("home");
  const [isClientReady, setIsClientReady] = useState(false);
  const [isUser, setIsUser] = useState(false);
  const [user] = useAtom(userAtom);

  useEffect(() => {
    // Ensure this logic runs only on the client
    const token = getStorage<ITokenAtom>("token", {}, "cookie");
    setIsUser(token?.role === "user");
    setIsClientReady(true);
  }, []);

  // Render nothing until the client is ready
  if (!isClientReady) return null;

  // Construct the user's full name
  const userFullName =
    [user.firstName, user.lastName].filter(Boolean).join(" ") ||
    (user.email
      ? user.email
          .split("@")[0]
          .replace(/[_\-.]/g, " ")
          .replace(/[^a-zA-Z ]/g, "")
      : "User");

  const isAccountSettings = section === "account_settings" || mobileStep === "account_settings";

  if (isAccountSettings) {
    return (
      <>
        <HeaderMobile
          title="Account Settings"
          onClickBackButton={() => {
            setMobileStep("home");
            router.replace("/accounts");
          }}
        />

        <div className="px-4 py-3 flex flex-col items-stretch gap-4">
          {NAVS_ITEMS_ACCOUNT_SETTING.map((item) => {
            return (
              <NavLink key={item.label} item={item} setMobileStep={setMobileStep}>
                <CardNavItem item={item} />
              </NavLink>
            );
          })}
        </div>
      </>
    );
  }

  const navPrimary = NAVS_PRIMARY.filter((item) => !item.userOnly || isUser);
  const navSecondary = NAVS_SECONDARY.filter((item) => !item.userOnly || isUser).map((item) => {
    if (item.label === "{{COUNTRY_CURRENCY}}") {
      const countryCode = user.preferences.SELECTED_COUNTRY || "";
      const country = getCountryByCode(countryCode);
      if (!country) return item;

      return {
        ...item,
        label: `${country.name} (${user.preferences.SELECTED_CURRENCY})`,
      };
    }
    return item;
  });

  const navTertiary = NAVS_TERTIARY.filter((item) => !item.userOnly || isUser);
  const navQuaternary = NAVS_QUATERNARY.filter((item) => !item.userOnly || isUser);

  return (
    <Wrapper withMobileNavbar>
      <div className="pb-[83px]">
        <HeaderMobileTitle title="Menu" />

        <div className="px-4 py-3 flex flex-col items-stretch gap-4">
          {/* User Info */}
          {isUser ? (
            <div className="p-3 bg-neutral-n200 rounded-lg flex flex-row items-center gap-3">
              <div className="bg-primary-p500 rounded-full w-10 h-10 flex items-center justify-center">
                <Icon variant="filled" size="lg" className="text-neutral-n0">
                  person
                </Icon>
              </div>
              <div>
                <Text variant="body" className="font-medium capitalize">
                  {userFullName}
                </Text>
                <Text variant="body2">{user.email}</Text>
              </div>
            </div>
          ) : (
            <a href={`${process.env.NEXT_PUBLIC_APP_URL || ""}/login`}>
              <div className="p-3 bg-primary-p500 rounded-lg flex flex-row items-center gap-3">
                <div className="bg-neutral-n0 rounded-full size-10 flex items-center justify-center">
                  <Icon variant="filled" size="lg" className="text-primary-p500">
                    person
                  </Icon>
                </div>
                <div>
                  <Text variant="body" className="font-medium capitalize text-neutral-n0">
                    Log In or Sign Up
                  </Text>
                </div>
              </div>
            </a>
          )}

          {/* Primary Navs */}
          {navPrimary.length > 0 && (
            <div className="grid grid-cols-2 gap-3">
              {navPrimary.map((item) => {
                return (
                  <NavLink key={item.label} item={item} setMobileStep={setMobileStep}>
                    <CardNavItemSmall item={item} />
                  </NavLink>
                );
              })}
            </div>
          )}

          {/* Secondary Navs */}
          {navSecondary.length > 0 && (
            <div className="bg-neutral-n200 rounded-lg">
              {navSecondary.map((item, index) => {
                return (
                  <NavLink key={item.label} item={item} setMobileStep={setMobileStep} nonUserRedirect={item.nonUserRedirect}>
                    <CardNavListItem item={item} index={index} />
                  </NavLink>
                );
              })}
            </div>
          )}

          {/* Tertiary Navs */}
          {navTertiary.length > 0 && (
            <div className="bg-neutral-n200 rounded-lg">
              {navTertiary.map((item, index) => {
                if (item.openInNewTab) {
                  return (
                    <a key={item.label} href={item.path} target="_blank" rel="noopener noreferrer" className="block">
                      <CardNavListItem item={item} index={index} />
                    </a>
                  );
                }

                return (
                  <NavLink key={item.label} item={item} setMobileStep={setMobileStep}>
                    <CardNavListItem item={item} index={index} />
                  </NavLink>
                );
              })}
            </div>
          )}

          {/* Quaternary Navs */}
          {navQuaternary.length > 0 && (
            <div className="bg-neutral-n200 rounded-lg">
              {navQuaternary.map((item, index) => {
                return (
                  <NavLink key={item.label} item={item} setMobileStep={setMobileStep}>
                    <CardNavListItem item={item} index={index} iconProps={{ variant: "filled" }} hideRightArrow />
                  </NavLink>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </Wrapper>
  );
};

const NavLink = ({
  item,
  children,
  setMobileStep,
  nonUserRedirect,
}: {
  item: TMenuItem;
  children: React.ReactNode;
  setMobileStep: (step: TMenuStep) => void;
  nonUserRedirect?: string;
}) => {
  const [token] = useAtom(tokenAtom);

  if (item.path) {
    if (!!nonUserRedirect && token?.role === "guest") {
      return (
        <a href={nonUserRedirect} className="cursor-pointer">
          {children}
        </a>
      );
    }

    return <a href={item.path}>{children}</a>;
  }

  if (item.mobileOpenStep)
    return (
      <div
        className={cn("cursor-pointer", item.mobileOpenStep === "account_settings" && "bg-neutral-n200 rounded-lg")}
        onClick={() => setMobileStep(item.mobileOpenStep ?? "home")}
      >
        {children}
      </div>
    );

  return <>{children}</>;
};

export default AccountMobilePage;
