import Container from "@/components/container";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import type { FC } from "react";

type CareHeaderProps = {
  className?: string;
  sticky?: boolean;
};

const CareHeader: FC<CareHeaderProps> = ({ className, sticky = false }) => {
  return (
    <>
      {/* {sticky && <div className="h-16 desktop:h-20" />} */}

      <header
        className={cn(
          "h-16 px-5 inline-flex items-center w-full",
          "desktop:h-20 desktop:px-19 desktop:py-7.5",
          "z-20 bg-neutral-n0 shadow-[0px_5px_15px_-3px_rgba(0,_0,_0,_0.1)]",
          className,
        )}
      >
        <Container className="flex flex-row items-center justify-center desktop:justify-between desktop:px-19">
          <div className="">
            <Link href="/">
              <Image alt="Zora" src="/zora.svg" width={77} height={20} className="select-none pointer-events-none desktop:mr-20" />
            </Link>
          </div>

          {sticky && (
            <div className="hidden desktop:flex flex-row items-center gap-6">
              <Text variant="body" className="font-semibold">
                Not sure where to start?
              </Text>
              <Button asChild variant="default" className="hidden desktop:block">
                <a href="/care/video-call/schedule">Book a Care Navigator Call</a>
              </Button>
            </div>
          )}
        </Container>
      </header>
    </>
  );
};

export default CareHeader;
