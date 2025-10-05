import { SearchBar } from "@/components/search-bar";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { useDirectoryClinicFilter } from "@/hooks/use-directory-clinic-filter";
import { TFilterCategory, TFilterSelected } from "@/types/directories-clinics";
import React, { FC, ReactElement, useEffect, useRef, useState } from "react";

export type SheetFilterProps = {
  open: boolean;
  setOpen: (open: boolean) => void;
  category: TFilterCategory;
  title: string;
  description: string;
  searchable?: boolean; // Optional prop to indicate if the filter is searchable
  searchQuery?: string; // Optional prop to pass the search query
  children: ReactElement<{ value: TFilterSelected; onChange: (value: TFilterSelected) => void; searchQuery?: string }>; // Accept a child component with specific props, including searchQuery
};

const LabelApply = ({ length }: { length: number }) => {
  const labels = ["Apply"];
  if (length > 0) labels.push(`(${length > 9 ? "9+" : length})`);
  return labels.join(" ");
};

// Utility function to compare two arrays by id
const areValuesEqual = (value1: TFilterSelected, value2: TFilterSelected): boolean => {
  if (value1.length !== value2.length) return false;
  return value1.every((item, index) => item.id === value2[index].id);
};

const SheetFilter: FC<SheetFilterProps> = ({ open, setOpen, category, title, description, searchable = false, children }) => {
  const { value: parentValue, onChange: parentOnChange } = useDirectoryClinicFilter();

  const [localValue, setLocalValue] = useState<TFilterSelected>(parentValue);
  const [isSearchBarFocused, setIsSearchBarFocused] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState(""); // Debounced query state
  const searchBarRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setLocalValue(parentValue);
    }
  }, [parentValue, open]);

  // Debounce logic for searchQuery
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedQuery(searchQuery); // Update debounced query after 300ms
    }, 300); // Reduced debounce delay to 300ms

    return () => {
      clearTimeout(handler); // Clear timeout if searchQuery changes before 300ms
    };
  }, [searchQuery]);

  const handleApply = () => {
    parentOnChange(localValue); // Call parent's onChange with the local value
    setSearchQuery(""); // Clear the search query
    setOpen(false); // Close the sheet
  };

  const handleReset = () => {
    const updatedParentValue = parentValue.filter((item) => item.category !== category); // Remove items of the relevant category
    parentOnChange(updatedParentValue); // Update the parent value
    setLocalValue([]); // Clear the local value for the relevant category
    setSearchQuery(""); // Clear the search query
    setOpen(false); // Close the sheet
  };

  const handleCancel = () => {
    setIsSearchBarFocused(false); // Set focus state to false
    searchBarRef.current?.blur(); // Remove focus from the SearchBar
  };

  const handleSheetClose = (isOpen: boolean) => {
    setOpen(isOpen);
    if (!isOpen) {
      setSearchQuery(""); // Clear the search query when the sheet is closed
    }
  };

  return (
    <Sheet open={open} onOpenChange={handleSheetClose}>
      <SheetContent side="bottom" className="py-6 px-4">
        <SheetHeader>
          <SheetTitle>{title}</SheetTitle>
          <SheetDescription className="sr-only">{description}</SheetDescription>
        </SheetHeader>

        <div className="mt-4 space-y-2">
          {searchable && (
            <div className="flex flex-row items-center gap-1">
              <SearchBar
                ref={searchBarRef}
                mode="clearable"
                value={searchQuery}
                onChange={(e) => setSearchQuery((e.target as HTMLInputElement).value)} // Update search query
                onFocus={() => setIsSearchBarFocused(true)} // Set focus state to true
                onBlur={() => setIsSearchBarFocused(false)} // Set focus state to false
                onClear={() => setSearchQuery("")} // Clear the search query
                placeholder={
                  category === "treatments"
                    ? "Search treatment"
                    : category === "languages"
                      ? "Search language"
                      : category === "locations"
                        ? "Search location"
                        : ""
                }
              />
              {isSearchBarFocused && (
                <Button variant="tertiary" size="rg" onClick={handleCancel}>
                  Cancel
                </Button>
              )}
            </div>
          )}

          {React.cloneElement(children, { value: localValue, onChange: setLocalValue, searchQuery: debouncedQuery })}
        </div>

        <div className="mt-4">
          <div className="flex flex-col gap-4 mt-8">
            <Button
              variant="default"
              onClick={handleApply}
              disabled={areValuesEqual(localValue, parentValue)} // Disable if values are the same
            >
              <LabelApply length={localValue.filter((item) => item.category === category).length} />
            </Button>
            <Button variant="secondary" onClick={handleReset}>
              Reset
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default SheetFilter;
