"use client";

import { tokenAtom } from "@/atoms";
import { useAtom } from "jotai";
import Image from "next/image";
import Link from "next/link";
import type { FC } from "react";
import { Button } from "./ui/button";

type HeaderMobileNavbarProps = {};

const HeaderMobileNavbar: FC<HeaderMobileNavbarProps> = () => {
  const [token] = useAtom(tokenAtom);

  return (
    <header className="desktop:hidden px-4 py-2 flex items-center justify-between bg-neutral-n0 sticky inset-y-0 z-50 h-16">
      <Link href="/">
        <Image alt="Zora" src="/zora.svg" width={77} height={20} className="select-none pointer-events-none" />
      </Link>

      <div className="flex items-center gap-2">
        {token.role !== "user" && (
          <>
            <Button variant="tertiary">
              <Link href="/signup">Sign Up</Link>
            </Button>
            <Button variant="default">
              <Link href="/login">Log In</Link>
            </Button>
          </>
        )}
      </div>
    </header>
  );
};

export default HeaderMobileNavbar;
