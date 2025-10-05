import Container from "@/components/container";
import { Icon } from "@/components/icon";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import type { FC } from "react";

type SectionNotAvailableProps = {
  type: "doctor" | "clinic";
  location: string;
  treatment: string;
};

const SectionNotAvailable: FC<SectionNotAvailableProps> = ({ type, location, treatment }) => {
  const scrollToBottom = () => {
    window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
  };

  return (
    <section className="px-4 desktop:px-19">
      <Container className="flex flex-col items-center desktop:text-center gap-8 desktop:px-19">
        <Text variant="h4">
          No {type === "doctor" ? "Doctors" : "Clinics"} Available in {location} Right Now
        </Text>
        <Text variant="body" className="text-balance">
          We're continuously updating our listings to bring you the best fertility care options. In the meantime, here are other nearby locations with
          trusted {treatment.toLowerCase()} {type === "doctor" ? "doctors" : "clinics"} you can explore.
        </Text>

        <div className="flex flex-col items-center gap-2">
          <Button variant="tertiary" onClick={scrollToBottom}>
            Explore {type === "doctor" ? "Doctors" : "Clinics"} Near {location}
          </Button>
          <Button variant="icon_primary" size="icon_default" className="p-0" onClick={scrollToBottom}>
            <Icon size="xl">keyboard_double_arrow_down</Icon>
          </Button>
        </div>
      </Container>
    </section>
  );
};

export default SectionNotAvailable;
