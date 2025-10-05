import Container from "@/components/container";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import type { FC } from "react";

type SectionReferEmployerProps = {
  onClick: () => void;
};

const SectionReferEmployer: FC<SectionReferEmployerProps> = ({ onClick }) => {
  return (
    <section className="bg-neutral-n0">
      <Container>
        <div className="px-4 desktop:px-19">
          <div className="p-6 bg-neutral-n200 rounded-xl flex flex-col desktop:flex-row items-stretch desktop:items-center justify-between gap-6 desktop:gap-15">
            <div className="flex flex-col gap-4">
              <Text variant="h5">Not Eligible For Corporate Membership?</Text>
              <Text>Help your company unlock these exclusive benefits.</Text>
            </div>

            <div>
              <Button variant="b2b_secondary" className="w-full desktop:w-auto desktop:min-w-60" onClick={onClick}>
                Refer Your Employer
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default SectionReferEmployer;
