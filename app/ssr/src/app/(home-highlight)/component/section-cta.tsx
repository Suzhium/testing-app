"use client";

import { ITokenAtom } from "@/atoms";
import Container from "@/components/container";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { getStorage } from "@/lib/jotai";
import Link from "next/link";
import type { FC } from "react";

type SectionCtaProps = {};

const SectionCta: FC<SectionCtaProps> = () => {
  const token = getStorage<ITokenAtom>("token", {}, "cookie");

  return (
    <section className="bg-[#D6D6FF]">
      <Container className="p-4 desktop:px-43 py-25 text-center space-y-8">
        <Text variant="h3" className="text-center text-secondary-s950">
          Zora is here to guide, support, and equip you with everything you need to confidently take the next step.
        </Text>

        {!token ||
          (token.role !== "user" && (
            <Button asChild variant="b2b_default" className="min-w-40">
              <Link href="/register">Sign Up</Link>
            </Button>
          ))}
      </Container>
    </section>
  );
};

export default SectionCta;
