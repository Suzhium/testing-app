"use client";

import { ITokenAtom } from "@/atoms";
import { useGuestLogin } from "@/hooks/use-guest-login";
import { getStorage } from "@/lib/jotai";
import { type FC, useEffect } from "react";

type PageComponentProps = {};

const PageComponent: FC<PageComponentProps> = () => {
  const token = getStorage<ITokenAtom>("token", {}, "cookie");
  const guestLogin = useGuestLogin();

  useEffect(() => {
    const handleGuestLogin = async () => {
      if (token.role !== "user" && !token.isAuthenticated) {
        await guestLogin();
        token.role = "guest";
      }
    };

    handleGuestLogin();
  }, []);

  return null;
};

export default PageComponent;
