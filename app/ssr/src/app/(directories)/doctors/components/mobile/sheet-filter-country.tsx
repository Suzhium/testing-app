import type { FC } from "react";

import ListCountries from "../list-countries";
import SheetFilter, { SheetFilterProps } from "./sheet-filter";

type SheetFilterCountryProps = Pick<SheetFilterProps, "open" | "setOpen" | "searchQuery"> & {};

const SheetFilterCountry: FC<SheetFilterCountryProps> = (props) => {
  return (
    <SheetFilter
      searchable
      category="locations"
      title="Filter by Location"
      description="Select the locations you want to filter by. You can select multiple locations."
      {...props}
    >
      <ListCountries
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

export default SheetFilterCountry;
