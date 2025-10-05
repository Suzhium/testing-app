import type { FC } from "react";
import ListTreatments from "../list-treatments";
import SheetFilter, { SheetFilterProps } from "./sheet-filter";

type SheetFilterTreatmentProps = Pick<SheetFilterProps, "open" | "setOpen" | "searchQuery"> & {};

const SheetFilterTreatment: FC<SheetFilterTreatmentProps> = (props) => {
  return (
    <SheetFilter
      category="treatments"
      title="Filter by Treatment"
      description="Select the treatments you want to filter by. You can select multiple treatments."
      {...props}
    >
      <ListTreatments
        // `value` and `onChange` is not important here, it will be overridden by the child component
        value={[]}
        onChange={() => {
          throw new Error("Function not implemented.");
        }}
        searchQuery={props.searchQuery || ""} // Pass searchQuery from SheetFilter
      />
    </SheetFilter>
  );
};

export default SheetFilterTreatment;
