"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { FC } from "react";
import { Text } from "./ui/text";

type NavbarDesktopLeftProps = {};

type TNavItem = {
  href: string;
  name?: string;
  icon?: React.ReactNode;
  active?: boolean;
};

export const PATH_HOME = "/";

const primaryNavItems: TNavItem[] = [
  { name: "Learn", href: "/learn" },
  { name: "Navigate", href: "/navigate" },
  { name: "Test", href: "/diagnostic-tests" },
  { name: "Shop", href: "/shop" },
  { name: "Find a Doctor", href: "/doctors" },
  { name: "Find a Clinic", href: "/clinics" },
];

const NavbarDesktopLeft: FC<NavbarDesktopLeftProps> = () => {
  const pathname = usePathname();

  const navItems = primaryNavItems.map((item) => {
    return { ...item, active: item.href === pathname || pathname.startsWith(item.href) };
  });

  return (
    <div className="flex-1 flex gap-8">
      {navItems.map((item) => {
        return (
          <Text key={item.href} asChild variant="body" className="desktop:leading-6 desktop:tracking-wide">
            <Link
              href={item.href}
              className={cn(
                "overflow-hidden text-nowrap text-ellipsis hover:font-semibold",
                item.active && "font-semibold pb-1 border-b-[1.5px] border-solid border-primary-p500",
              )}
            >
              {item.name}
            </Link>
          </Text>
        );
      })}
    </div>
  );
};

export default NavbarDesktopLeft;
