import type { FC } from "react";
import { Checkbox } from "./ui/checkbox";

type TOption = {
  value: string;
  label: string;
};
type CheckboxSelectProps = {
  options?: TOption[];
  values: string[];
  onChange: (value: string[]) => void;
};

const CheckboxSelect: FC<CheckboxSelectProps> = ({ options, values, onChange }) => {
  return (
    <div className="flex flex-col gap-4">
      {options?.map((option) => (
        <div key={option.value} className="flex items-center gap-3 px-4 py-5 border border-neutral-n550 rounded-lg">
          <Checkbox
            id={option.value}
            name={option.value}
            value={option.value}
            onCheckedChange={() => {
              if (values.includes(option.value)) {
                onChange(values.filter((v) => v !== option.value));
              } else {
                onChange([...values, option.value]);
              }
            }}
          />
          <label htmlFor={option.value} className="cursor-pointer">
            {option.label}
          </label>
        </div>
      ))}
    </div>
  );
};

export default CheckboxSelect;
