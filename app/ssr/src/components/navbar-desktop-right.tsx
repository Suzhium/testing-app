"use client";

import { tokenAtom } from "@/atoms/auth";
import { shopAtom } from "@/atoms/shop";
import { userAtom } from "@/atoms/user";
import { Icon } from "@/components/icon";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useGuestLogin } from "@/hooks/use-guest-login";
import { clearAllStorage } from "@/lib/jotai";
import { cn } from "@/lib/utils";
import { useUserLogoutMutation } from "@/query";
import { useAtom } from "jotai";
import { GraduationCapIcon, IdCardIcon, LogOutIcon, SettingsIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type FC, useMemo, useState } from "react";
import { toast } from "sonner";
import AccountIcon from "./icon/account";
import ActivityIcon from "./icon/activity";
import BagIcon from "./icon/bag";
import { PATH_HOME } from "./navbar-desktop-left";
import { Button, type ButtonProps } from "./ui/button";
import { Text } from "./ui/text";

type NavbarDesktopRightProps = {};

type TNavItem = {
  href: string;
  name?: string;
  icon?: React.ReactNode;
  className?: string;
  active?: boolean;
  buttonVariant: ButtonProps["variant"];
  buttonClassName?: ButtonProps["className"];
};

const primaryButtonClassNames = "rounded-full font-semibold tracking-[1px] leading-[150%]";

const NavbarDesktopRight: FC<NavbarDesktopRightProps> = () => {
  const pathname = usePathname();
  const [shop] = useAtom(shopAtom);
  const [user] = useAtom(userAtom);
  const [token, setToken] = useAtom(tokenAtom);
  const [showDropdown, setShowDropdown] = useState<boolean>(false);
  const guestLogin = useGuestLogin();

  // Query
  const logoutMutation = useUserLogoutMutation();

  const itemsInCart = shop.cart?.products?.length ?? 0;
  const navItems = useMemo(() => {
    const primaryNavItems: TNavItem[] = [
      // {
      //   name: "Sign Up",
      //   href: "/register",
      //   buttonVariant: "ghost",
      //   buttonClassName: cn("text-primary-p500 font-semibold tracking-[1px] leading-[150%]", token.role === "user" && "hidden"),
      // },
      {
        name: "Log In / Sign Up",
        href: "/login",
        buttonVariant: "default",
        buttonClassName: cn(primaryButtonClassNames, token.role === "user" && "hidden"),
      },
    ];

    return primaryNavItems.map((item) => {
      return { ...item, active: item.href === pathname };
    });
  }, [token.role]);

  const handleLogout = async () => {
    try {
      await logoutMutation.mutateAsync();
    } catch {}

    clearAllStorage();

    setToken((prev) => ({ ...prev, role: "guest" }));

    await guestLogin();

    toast.success("Logout successful", {
      style: { background: "white", border: "none" },
    });

    window.location.href = PATH_HOME;
  };

  return (
    <div className="flex flex-row items-center gap-5">
      <Button asChild variant="ghost" size="sm" className="space-x-2 p-0!">
        <Link href={token.role === "user" ? "/accounts/country" : "/register?redirectTo=/accounts/country"}>
          <Icon variant="filled" size="xl" className="mx-0">
            language
          </Icon>
          <Text variant="subheading">{user.preferences.SELECTED_COUNTRY}</Text>
        </Link>
      </Button>

      {token.role === "user" && (
        <Button asChild variant="default" size="sm" className={primaryButtonClassNames}>
          <a href="https://wa.me/6587770688" target="_blank" rel="noopener noreferrer">
            Chat with us
          </a>
        </Button>
      )}

      <div className="relative">
        <Link href="/cart">
          <BagIcon width={34} height={34} className="size-8.5" />

          {itemsInCart > 0 && (
            <span className="absolute right-0 bottom-0 text-[9px] leading-3.5 size-[14.5px] text-white bg-primary-p500 px-1.25 py-0.5 rounded-full flex items-center justify-center">
              {itemsInCart > 9 ? "9+" : itemsInCart}
            </span>
          )}
        </Link>
      </div>

      {token.role === "user" && (
        <div className="relative">
          <DropdownMenu open={showDropdown} onOpenChange={setShowDropdown}>
            <DropdownMenuTrigger asChild>
              <AccountIcon width={34} height={34} onClick={() => setShowDropdown(true)} className="cursor-pointer" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="p-0 w-52">
              {process.env.NODE_ENV === "development" && (
                <>
                  <DropdownMenuLabel>
                    <Text variant="body2" className="font-bold">
                      UID:
                    </Text>
                    <Text variant="body2">{user.id}</Text>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator className="my-0" />
                </>
              )}
              <DropdownMenuLabel className="flex flex-col gap-1 px-2 py-3 *:text-[14px] *:text-neutral-n600 *:font-medium *:block *:truncate *:leading-4">
                <span>Signed in as</span>
                <span>{user.email}</span>
              </DropdownMenuLabel>
              <DropdownMenuSeparator className="my-0" />

              <DropdownMenuItem asChild className="px-2 py-3">
                <Link href="/activity" className="cursor-pointer">
                  Activity
                  <DropdownMenuShortcut>
                    <ActivityIcon />
                  </DropdownMenuShortcut>
                </Link>
              </DropdownMenuItem>

              <DropdownMenuSeparator className="my-0" />

              <DropdownMenuItem asChild className="px-2 py-3">
                <Link href="/memberships" className="cursor-pointer">
                  Corporate Membership
                  <DropdownMenuShortcut>
                    <IdCardIcon />
                  </DropdownMenuShortcut>
                </Link>
              </DropdownMenuItem>

              <DropdownMenuSeparator className="my-0" />

              <DropdownMenuItem asChild className="px-2 py-3">
                <Link href="/subscription" className="cursor-pointer">
                  Manage Learn Subscription
                  <DropdownMenuShortcut>
                    <GraduationCapIcon />
                  </DropdownMenuShortcut>
                </Link>
              </DropdownMenuItem>

              <DropdownMenuSeparator className="my-0" />

              <DropdownMenuItem asChild className="px-2 py-3">
                <Link href="/accounts" className="cursor-pointer">
                  Account Settings
                  <DropdownMenuShortcut>
                    <SettingsIcon />
                  </DropdownMenuShortcut>
                </Link>
              </DropdownMenuItem>

              <DropdownMenuSeparator className="my-0" />

              <DropdownMenuItem className="px-2 py-3 cursor-pointer" onClick={handleLogout}>
                Log Out
                <DropdownMenuShortcut>
                  <LogOutIcon />
                </DropdownMenuShortcut>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      )}

      {navItems.map((item) => {
        return (
          <Button asChild key={item.href} variant={item.buttonVariant} size="sm" className={item.buttonClassName}>
            <Link href={item.href} className={item?.className}>
              {item?.name && item.name}

              {item?.icon && item.icon}
            </Link>
          </Button>
        );
      })}
    </div>
  );
};

export default NavbarDesktopRight;
