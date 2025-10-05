import { Text } from "@/components/ui/text";
import type { FC, ReactNode } from "react";

type BlockNoClinicDoctorProps = {
  type: "doctor" | "clinic";
  children: ReactNode;
};

const BlockNoClinicDoctor: FC<BlockNoClinicDoctorProps> = ({ type, children }) => {
  return (
    <div className="col-span-2 flex flex-col items-center justify-center gap-4 mt-10">
      <img src={`/images/il-no-${type}.webp`} alt="No data found" className="size-50" />

      <div className="space-y-2">
        <Text as="div" variant="subheading" className="text-center text-pretty">
          {children}
        </Text>

        <Text as="div" variant="body" className="text-center text-pretty desktop:max-w-[500px]">
          Try adjusting your filters or searching with different keywords to see more results.
        </Text>
      </div>
    </div>
  );
};

export default BlockNoClinicDoctor;
