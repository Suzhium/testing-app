"use client";

import { useApiGetUserProfile } from "@/api/user/profile";
import { IUserAtom, userAtom } from "@/atoms";
import Container from "@/components/container";
import { cn } from "@/lib/utils";
import { useAtom } from "jotai";
import Image from "next/image";
import Link from "next/link";
import { type FC, useEffect, useState } from "react";
import NavbarDesktopLeft from "./navbar-desktop-left";
import NavbarDesktopRight from "./navbar-desktop-right";

type NavbarDesktopProps = {};

const NavbarDesktop: FC<NavbarDesktopProps> = () => {
  const [, setUser] = useAtom(userAtom);
  const { data: dataUserProfile, isSuccess: isSuccessfullyLoadUserProfile } = useApiGetUserProfile({});
  const [isClientReady, setIsClientReady] = useState(false);

  useEffect(() => {
    // Mark the component as ready for client-side rendering
    setIsClientReady(true);

    if (isSuccessfullyLoadUserProfile) {
      setUser(dataUserProfile?.data as unknown as IUserAtom);
    }
  }, [isSuccessfullyLoadUserProfile, dataUserProfile]);

  // Render nothing until the client is ready
  if (!isClientReady) {
    return null;
  }

  return (
    <nav
      className={cn(
        "hidden",
        "sticky top-0 left-0 right-0 z-20 bg-primary-p50",
        "desktop:flex desktop:items-center desktop:h-[var(--desktop-header-height)]",
      )}
    >
      <Container className="flex flex-row justify-between items-center desktop:px-19 ">
        <Link href="/">
          <Image alt="Zora" src="/zora.svg" width={77} height={20} className="select-none pointer-events-none mr-12" />
        </Link>

        <NavbarDesktopLeft />
        <NavbarDesktopRight />
      </Container>
    </nav>
  );
};

export default NavbarDesktop;
