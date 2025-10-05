import { cn } from "@/lib/utils";
import Image from "next/image";
import type { FC } from "react";
import { Button } from "./ui/button";

type ButtonFloatingWhatsappProps = {
  mobileHasBottomNavbar?: boolean;
};

const ButtonFloatingWhatsapp: FC<ButtonFloatingWhatsappProps> = ({ mobileHasBottomNavbar = false }) => {
  return (
    <div className={cn("fixed bottom-4 right-4 z-40", mobileHasBottomNavbar && "bottom-25 desktop:bottom-4")}>
      <Button asChild className="bg-[#25D366] hover:bg-[#25D366] active:bg-[#25D366] disabled:bg-[#25D366] border-0 !p-0 !size-14">
        <a href="https://wa.me/6587770688" target="_blank" rel="noopener noreferrer">
          <Image alt="Contact" src="/images/ic-whatsapp.png" width={32} height={32} className="size-8" />
        </a>
      </Button>
    </div>
  );
};

export default ButtonFloatingWhatsapp;
