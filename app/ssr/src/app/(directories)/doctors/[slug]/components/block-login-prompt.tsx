import Container from "@/components/container";
import { Icon } from "@/components/icon";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { TDoctor } from "@/types/directories-doctors";
import Link from "next/link";
import type { FC } from "react";

type BlockLoginPromptProps = {
  data: TDoctor;
};

const BlockLoginPrompt: FC<BlockLoginPromptProps> = ({ data }) => {
  const redirectTo = `/doctors/${data.slug}`;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 bg-gradient-to-t from-neutral-n0 from-80% to-transparent to-100% px-6 pt-20 pb-10 desktop:px-6 desktop:pt-20 desktop:pb-15">
      <Container className="flex flex-col items-center gap-8">
        <div className="space-y-5 text-center">
          <Text variant="h4">Access all doctor details by creating an account</Text>
          <Text variant="body2">Start your journey to better care — it takes less than a minute</Text>
        </div>

        <div className="space-y-4 text-center w-full">
          <Button asChild size="rg" className="w-full tablet:w-auto tablet:min-w-[360px] gap-3">
            <Link href={`/register?redirectTo=${redirectTo}`}>
              <Icon variant="filled">mail</Icon>
              Continue with Email
            </Link>
          </Button>

          <div className="space-x-1 text-center">
            <Text className="inline-block">Already have an account?</Text>
            <Button asChild variant="tertiary_2" size="rg" className="inline-block !px-2 !py-1">
              <Link href={`/login?redirectTo=${redirectTo}`}>Log In</Link>
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default BlockLoginPrompt;
