import BlockNoClinicDoctor from "@/app/(directories)/components/block-no-clinic-doctor";
import type { FC } from "react";

type BlockNoClinicProps = {};

const BlockNoClinic: FC<BlockNoClinicProps> = () => {
  return <BlockNoClinicDoctor type="clinic">Oops! No clinics found</BlockNoClinicDoctor>;
};

export default BlockNoClinic;
