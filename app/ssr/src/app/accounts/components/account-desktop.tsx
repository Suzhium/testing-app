"use client";

import { ITokenAtom } from "@/atoms";
import NavbarDesktop from "@/components/navbar-desktop";
import { Text } from "@/components/ui/text";
import { getStorage } from "@/lib/jotai";
import { type FC, Fragment, useEffect, useState } from "react";
import CardNavItem from "./card-nav-item";
import { NAVS_ITEMS_ACCOUNT_SETTING } from "./consts";

type AccountDesktopPageProps = {};

const AccountDesktopPage: FC<AccountDesktopPageProps> = () => {
  const [isClientReady, setIsClientReady] = useState(false);
  const [isUser, setIsUser] = useState(false);

  useEffect(() => {
    // Ensure this logic runs only on the client
    const token = getStorage<ITokenAtom>("token", {}, "cookie");
    setIsUser(token?.role === "user");
    setIsClientReady(true);
  }, []);

  useEffect(() => {
    // Only redirect if client is ready, user is not logged in, and window is greater than 1024px
    if (isClientReady && !isUser && typeof window !== "undefined" && window.innerWidth >= 1024) {
      window.location.href = "/login";
    }
  }, [isClientReady, isUser]);

  // Render nothing until the client is ready
  if (!isClientReady) return null;

  if (!isUser) return null;

  return (
    <>
      <NavbarDesktop />

      <div className="w-full mx-auto max-w-4xl">
        <section className="pt-14 px-6 space-y-7">
          <Text variant="h4">Account</Text>

          <div className="grid grid-cols-2 gap-6">
            {NAVS_ITEMS_ACCOUNT_SETTING.map((item) => (
              <Fragment key={item.label}>
                {item.path ? (
                  <a href={item.path} className="cursor-pointer">
                    <CardNavItem item={item} />
                  </a>
                ) : (
                  <CardNavItem item={item} />
                )}
              </Fragment>
            ))}
          </div>
        </section>
      </div>
    </>
  );
};

export default AccountDesktopPage;
