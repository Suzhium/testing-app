import type { FC } from "react";

import ListLanguages from "../list-languages";
import SheetFilter, { SheetFilterProps } from "./sheet-filter";

type SheetFilterLanguageProps = Pick<SheetFilterProps, "open" | "setOpen" | "searchQuery"> & {};

const SheetFilterLanguage: FC<SheetFilterLanguageProps> = (props) => {
  return (
    <SheetFilter
      category="languages"
      title="Filter by Language"
      description="Select the languages you want to filter by. You can select multiple languages."
      {...props}
    >
      <ListLanguages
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

export default SheetFilterLanguage;
