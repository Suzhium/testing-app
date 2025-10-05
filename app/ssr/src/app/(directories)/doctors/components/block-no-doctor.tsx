import BlockNoClinicDoctor from "@/app/(directories)/components/block-no-clinic-doctor";
import type { FC } from "react";

type BlockNoDoctorProps = {};

const BlockNoDoctor: FC<BlockNoDoctorProps> = () => {
  return <BlockNoClinicDoctor type="doctor">Oops! No doctors found</BlockNoClinicDoctor>;
};

export default BlockNoDoctor;
