"use client";

import { useApiMutateUserLogout } from "@/api/user/profile";
import { tokenAtom } from "@/atoms";
import { PATH_HOME } from "@/components/navbar-desktop-left";
import { useGuestLogin } from "@/hooks/use-guest-login";
import { clearAllStorage } from "@/lib/jotai";
import { useAtom } from "jotai";
import { type FC, useEffect } from "react";
import { toast } from "sonner";

type LogoutPageProps = {};

const LogoutPage: FC<LogoutPageProps> = () => {
  const [_, setToken] = useAtom(tokenAtom);
  const guestLogin = useGuestLogin();

  const { mutateAsync } = useApiMutateUserLogout({});

  const logOut = async () => {
    mutateAsync({}).catch((e) => console.error(e));

    clearAllStorage();

    setToken((prev) => ({ ...prev, role: "guest" }));

    await guestLogin();

    toast.success("Logout successful", { style: { background: "white", border: "none" } });

    window.location.href = PATH_HOME;
  };

  useEffect(() => {
    logOut();
  }, []);

  return (
    <>
      <div className="flex items-center justify-center w-full h-screen">
        <h1 className="text-2xl font-bold">Logging out...</h1>
      </div>
    </>
  );
};

export default LogoutPage;
