"use client";

import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";
import type { FC } from "react";
import { Icon } from "./icon";
import { Button } from "./ui/button";
import { Text } from "./ui/text";

type HeaderMobileProps = {
  className?: string;
  title?: string;
  children?: React.ReactNode;
  hideBackButton?: boolean;
  onClickBackButton?: () => void;
  right?: React.ReactNode;
};

const HeaderMobile: FC<HeaderMobileProps> = ({ className, title, children, hideBackButton = false, onClickBackButton, right }) => {
  const router = useRouter();

  return (
    <header
      className={cn("bg-neutral-n0 h-16 p-4 flex justify-center items-center gap-5 sticky top-0 left-0 right-0 z-20 desktop:hidden", className)}
    >
      {!hideBackButton ? (
        <Button
          variant="icon"
          size="icon_sm"
          onClick={() => {
            if (onClickBackButton) {
              onClickBackButton();
              return;
            }

            // Navigate back to the previous page
            if (window.history.length > 1) router.back();
            // Redirect to the fallback route (e.g., accounts) if no history is available
            else router.push("/");
          }}
        >
          <Icon size="md">arrow_left_alt</Icon>
        </Button>
      ) : (
        <div className="w-8" />
      )}

      <div className="flex-1 text-center">
        {!children && title && (
          <Text variant="subheading" className="text-neutral-n800 tracking-normal line-clamp-1">
            {title}
          </Text>
        )}

        {children && children}
      </div>

      {right ? right : <div className="w-8" />}
    </header>
  );
};

export default HeaderMobile;
