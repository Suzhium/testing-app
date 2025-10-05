import type { FC } from "react";
import ListGenders from "../list-genders";
import SheetFilter, { SheetFilterProps } from "./sheet-filter";

type SheetFilterGenderProps = Pick<SheetFilterProps, "open" | "setOpen"> & {};

const SheetFilterGender: FC<SheetFilterGenderProps> = (props) => {
  return (
    <SheetFilter category="genders" title="Filter by Gender" description="" {...props}>
      <ListGenders
        // `value` and `onChange` is not important here, it will be overridden by the child component
        value={[]}
        onChange={() => {
          throw new Error("Function not implemented.");
        }}
      />
    </SheetFilter>
  );
};

export default SheetFilterGender;
