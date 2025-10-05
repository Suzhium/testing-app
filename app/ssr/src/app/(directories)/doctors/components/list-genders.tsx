import { useDirectoryDoctorFilter } from "@/hooks/use-directory-doctor-filter";
import { TFilterSelected } from "@/types/directories-doctors";
import { FC } from "react";
import ListBaseRadio from "./list-base-radio";

type ListGendersProps = {
  value: TFilterSelected;
  onChange: (value: TFilterSelected) => void;
};

const ListGenders: FC<ListGendersProps> = ({ value, onChange }) => {
  const { options } = useDirectoryDoctorFilter();
  if (!options) return null;

  const items: TFilterSelected = options.genders ? options.genders.map((item) => ({ category: "genders", label: item.label, id: item.value })) : [];

  return <ListBaseRadio items={items} value={value} onChange={onChange} />;
};

export default ListGenders;
