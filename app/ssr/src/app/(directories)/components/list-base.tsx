import type { FC } from "react";

import { Checkbox } from "@/components/ui/checkbox";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";
import { TFilterSelected } from "@/types/directories-doctors";

type ListBaseProps = {
  items: TFilterSelected;
  value: TFilterSelected;
  onChange: (value: TFilterSelected) => void;
};

const ListBase: FC<ListBaseProps> = ({ items, value, onChange }) => {
  return (
    <>
      {items.length === 0 && (
        <Text variant="body2" className="my-4 italic text-center text-neutral-n600">
          No filters available
        </Text>
      )}

      {items.length > 0 &&
        items.map((item) => {
          const isChecked = value.some((v) => {
            const isSameId = v.id && item.id ? v.id === item.id : false;
            const isSameLabel = v.id && item.label ? v.id.toLowerCase() === item.label.toLowerCase() : false;

            return isSameId || isSameLabel;
          });
          const onCheckUncheck = () => {
            onChange(isChecked ? value.filter((v) => v.id !== item.id) : [...value, item]);
          };

          return (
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
              <Checkbox id={item.id} className="mb-0 mt-0.5" checked={isChecked} onCheckedChange={onCheckUncheck} />

              <Text asChild variant="body" className="leading-none cursor-pointer">
                <label
                  htmlFor={item.id}
                  className="flex-1 py-3 desktop:py-0 peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  onClick={(e) => {
                    e.preventDefault(); // Prevent default label behavior
                    onCheckUncheck(); // Manually trigger the checkbox toggle
                  }}
                >
                  {item.label}
                </label>
              </Text>
            </div>
          );
        })}
    </>
  );
};

export default ListBase;
