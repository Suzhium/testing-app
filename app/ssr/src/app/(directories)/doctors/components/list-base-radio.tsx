import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";
import { TFilterSelected } from "@/types/directories-doctors";
import type { FC } from "react";

type ListBaseRadioProps = {
  items: TFilterSelected;
  value: TFilterSelected;
  onChange: (value: TFilterSelected) => void;
};

const ListBaseRadio: FC<ListBaseRadioProps> = ({ items, value, onChange }) => {
  const selectedId = value.filter((v) => v.category === "genders").map((v) => v.id)[0];

  const handleSelect = (item: TFilterSelected[number]) => {
    const updatedValue = value.filter((v) => v.category !== "genders");
    onChange([...updatedValue, item]); // Update the value array to contain only the selected item
  };

  if (items.length === 0) {
    return (
      <Text variant="body2" className="text-neutral-n600 text-center italic my-4">
        No filters available
      </Text>
    );
  }

  return (
    <RadioGroup
      className="gap-0"
      value={selectedId || ""}
      onValueChange={(id) => {
        const selectedItem = items.find((item) => item.id === id);
        if (selectedItem) {
          handleSelect(selectedItem);
        }
      }}
    >
      {items.map((item) => (
        <div
          key={item.id}
          className={cn(
            "flex space-x-2",

            // Mobile
            "flex-row-reverse items-center justify-between px-4 my-0 border-b border-neutral-n400",

            // Desktop
            "desktop:flex-row desktop:items-start desktop:justify-normal desktop:px-0 desktop:py-2 desktop:border-0",
          )}
        >
          <RadioGroupItem id={item.id} value={item.id} className="mb-0 mt-0.5 px-0" />

          <Text asChild variant="body" className="leading-none cursor-pointer px-0">
            <label htmlFor={item.id} className="flex-1 py-3 desktop:py-0  peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
              {item.label}
            </label>
          </Text>
        </div>
      ))}
    </RadioGroup>
  );
};

export default ListBaseRadio;
