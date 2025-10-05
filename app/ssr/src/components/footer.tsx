"use client";
import Container from "@/components/container";
import InstagramIcon from "@/components/icon/instagram";
import LinkedinIcon from "@/components/icon/linkedin";
import TiktokIcon from "@/components/icon/tiktok";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { type FC } from "react";

type FooterProps = {
  withMobileFooter?: boolean;
};
const isFetching = false;

const Footer: FC<FooterProps> = ({ withMobileFooter = false }) => {
  const links: Array<{ title: string; items: Array<{ label: string; href: string }> }> = [
    {
      title: "Learn Courses",
      items: [
        ...[
          {
            label: "Egg Freezing",
            href: "/learn/courses/egg-freezing",
          },
          {
            label: "IVF",
            href: "/learn/courses/ivf",
          },
          {
            label: "Menopause",
            href: "/learn/courses/menopause",
          },
        ],
        // ...(data?.data?.length
        //   ? data.data.map((course) => ({
        //       label: course.name.endsWith(" Course") ? course.name.slice(0, -7) : course.name,
        //       href: `/learn/courses/${course.slug}`,
        //     }))
        //   : []),
      ],
    },
    {
      title: "Care Navigator",
      items: [
        { label: "Egg Freezing", href: "/navigate/egg-freezing" },
        { label: "IVF", href: "/navigate/ivf" },
        { label: "Menopause", href: "/navigate/menopause" },
      ],
    },
    {
      title: "Test",
      items: [
        { label: "Fertility", href: "/diagnostic-tests/fertility" },
        { label: "Menopause", href: "/diagnostic-tests/menopause" },
      ],
    },
    {
      title: "Resources",
      items: [
        { label: "Shop", href: "/shop" },
        { label: "Find a Doctor", href: "/doctors" },
        { label: "Find a Clinic", href: "/clinics" },
      ],
    },
  ];

  return (
    <footer className={cn("hidden desktop:block bg-neutral-n100", withMobileFooter && "block")}>
      <Container className="px-4 py-15 desktop:px-19 desktop:py-15 space-y-10">
        <div className="grid grid-cols-2 tablet:grid-cols-4 desktop:grid-cols-7 gap-10">
          <div className="col-span-2 tablet:col-span-4 desktop:col-span-3 flex flex-col items-start gap-5">
            <Link href="/">
              <Image alt="Zora" src="/zora.svg" width={77} height={20} className="select-none pointer-events-none" />
            </Link>

            <div className="space-y-4">
              <Text variant="body">Zora Health is Asia's leading fertility, menopause & family health platform.</Text>

              <div className="flex flex-row items-center gap-4">
                <a href="https://www.instagram.com/zora.health" target="_blank" rel="noopener noreferrer">
                  <InstagramIcon />
                </a>
                <a href="https://www.linkedin.com/company/zorahealth" target="_blank" rel="noopener noreferrer">
                  <LinkedinIcon />
                </a>
                <a href="https://www.tiktok.com/@zora.health" target="_blank" rel="noopener noreferrer">
                  <TiktokIcon />
                </a>
              </div>
            </div>
          </div>

          {isFetching ? (
            <>
              {Array.from({ length: 4 }).map((_, idx1) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
                <div key={idx1} className="col-span-1 flex flex-col items-start gap-4">
                  <Skeleton className="h-5 w-4/5" />

                  {Array.from({ length: 4 }).map((_, idx2) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
                    <Skeleton key={`${idx1}-${idx2}`} className={cn("h-5 w-24", idx2 % 2 === 0 && "w-3/5", idx2 % 2 === 1 && "w-full")} />
                  ))}
                </div>
              ))}
            </>
          ) : (
            <>
              {links
                // .filter((link) => link.items.length > 0)
                .map((link) => (
                  <div key={link.title} className="col-span-1 flex flex-col items-start gap-4">
                    <Text variant="body" className="font-semibold">
                      {link.title}
                    </Text>

                    {link.items.map((item) => (
                      <Link key={item.label} href={item.href} className="hover:underline hover:underline-offset-4">
                        <Text variant="body">{item.label}</Text>
                      </Link>
                    ))}
                  </div>
                ))}
            </>
          )}
        </div>

        <Separator />

        <div className="flex flex-col gap-5 desktop:flex-row desktop:items-center desktop:justify-between desktop:gap-6">
          <Text variant="body2" className="text-neutral-n700">
            &copy; 2025. Zora Healthcare Pte Ltd. All rights reserved.
          </Text>

          <div className="flex flex-row items-center justify-between gap-1 tablet:gap-6">
            {[
              { href: "https://zorahealth.co/disclaimer/", label: "Disclaimer" },
              { href: "https://zorahealth.co/terms-of-use/", label: "Terms of Use" },
              { href: "https://zorahealth.co/privacy-policy/", label: "Privacy Policy" },
            ].map((item) => (
              <a key={item.label} href={item.href} className="hover:underline hover:underline-offset-4" target="_blank" rel="noopener noreferrer">
                <Text variant="body2" className="text-neutral-n700">
                  {item.label}
                </Text>
              </a>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
