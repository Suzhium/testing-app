"use client";

import { useApiGetUserProfile } from "@/api/user/profile";
import { IUserAtom, tokenAtom, userAtom } from "@/atoms";
import { cn } from "@/lib/utils";
import { useAtom } from "jotai";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type FC, useEffect, useMemo } from "react";
import { Icon, IconProps } from "./icon";
import { Text } from "./ui/text";

type NavbarMobileProps = {
  className?: string;
};

type NavBarItem = {
  path: string;
  childrenPaths?: string[];
  label: string;
  icon: string;
  iconVariant?: IconProps["variant"];
};

const items: Array<NavBarItem> = [
  {
    path: "/",
    childrenPaths: ["/"],
    label: "Home",
    icon: "house",
  },
  {
    path: "/navigate",
    childrenPaths: ["/navigate", "/navigate/egg-freezing", "/navigate/ivf", "/navigate/menopause"],
    label: "Navigate",
    icon: "heart_plus",
  },
  {
    path: "/learn",
    childrenPaths: ["/learn"],
    label: "Learn",
    icon: "book_2",
  },
  {
    path: "/diagnostic-tests",
    childrenPaths: ["/diagnostic-tests"],
    label: "Test",
    icon: "lab_research",
    iconVariant: "filled",
  },
];

const NavbarMobile: FC<NavbarMobileProps> = ({ className }) => {
  const path = usePathname();
  const [token] = useAtom(tokenAtom);
  const [, setUser] = useAtom(userAtom);

  const { data: dataUserProfile, isSuccess: isSuccessfullyLoadUserProfile } = useApiGetUserProfile({});

  useEffect(() => {
    if (isSuccessfullyLoadUserProfile) {
      setUser(dataUserProfile?.data as unknown as IUserAtom);
    }
  }, [isSuccessfullyLoadUserProfile, dataUserProfile]);

  const navItems = useMemo(() => {
    if (token.role === "user") {
      return [
        ...items,

        {
          path: "/accounts",
          childrenPaths: ["/subscription"],
          label: "Menu",
          icon: "menu",
        },
      ] as NavBarItem[];
    }

    return [
      ...items,
      {
        path: "/accounts",
        childrenPaths: ["/subscription", "/doctors", "/clinics"],
        label: "Menu",
        icon: "menu",
      },
    ] as NavBarItem[];
  }, [token]);

  return (
    <nav
      className={cn(
        "desktop:hidden bg-neutral-n0 sticky bottom-0 left-0 right-0 z-50 shadow-[0px_-5px_15px_-3px_rgba(0,_0,_0,_0.1)] h-[83px]",
        "px-6 py-4",
        className,
      )}
    >
      <ul className="flex flex-row items-center justify-between">
        {navItems.map((item) => {
          const isActive =
            path === item.path ||
            (item.childrenPaths?.includes("/") && path === "/") ||
            item.childrenPaths?.some((p) => p !== "/" && path.startsWith(p));

          return (
            <li key={item.path}>
              <Link href={item.path} className="group flex flex-col items-center justify-center gap-1">
                <Icon
                  size="xl"
                  variant={item.iconVariant ?? "outlined"}
                  className={cn("text-neutral-n700 group-hover:text-primary-p500", isActive && "text-primary-p500")}
                >
                  {item.icon}
                </Icon>

                <Text variant="caption" className={cn("text-neutral-n700 group-hover:text-primary-p500", isActive && "text-primary-p500")}>
                  {item.label}
                </Text>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default NavbarMobile;
