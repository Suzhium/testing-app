"use client";
import HeaderMobile from "@/components/header-mobile";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <Fragment>
      <header
        className={cn(
          "hidden",
          "desktop:bg-neutral-n100 desktop:py-[25px] desktop:px-[64px]",
          "desktop:flex desktop:flex-row desktop:justify-start desktop:items-center desktop:gap-5",
        )}
      >
        <Link href="/">
          <Image alt="" src="/zora.svg" width={77} height={20} className="pointer-events-none select-none" />
        </Link>

        <span className="user-select-none">|</span>

        <Text variant="h5" className="text-neutral-n700">
          Checkout
        </Text>
      </header>

      <HeaderMobile className="desktop:hidden bg-neutral-100" title="Checkout" />

      {children}
    </Fragment>
  );
}
