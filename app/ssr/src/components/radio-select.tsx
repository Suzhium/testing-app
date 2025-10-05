import { cn } from "@/lib/utils";
import type { FC } from "react";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";

export type TRadioSelectOption = {
  value: string;
  label: string;
  rightIcon?: React.ReactNode;
  leftIcon?: React.ReactNode;
  disabled?: boolean;
  className?: string;
};

type RadioSelectProps = {
  options?: TRadioSelectOption[];
  value: string;
  onChange: (value: string) => void;
  optionProps?: Omit<React.HTMLAttributes<HTMLDivElement>, "className"> & {
    className?: ({
      value,
      optionValue,
      disabled,
      className,
    }: { value: string; optionValue: string; disabled: boolean; className?: string }) => string;
  };
  labelProps?: React.HTMLAttributes<HTMLLabelElement>;
};

const RadioSelect: FC<RadioSelectProps> = ({ options, value, onChange, optionProps, labelProps }) => {
  return (
    <div className="flex flex-col gap-4">
      <RadioGroup
        value={value}
        onValueChange={(value) => {
          onChange(value);
        }}
      >
        {options?.map((option) => {
          const isSelected = value === option.value;
          const isDisabled = option.disabled || false;

          return (
            <div
              key={option.value}
              {...optionProps}
              className={cn(
                "flex items-center gap-3 border border-neutral-n550 rounded-lg",
                isDisabled && "border-neutral-n500 bg-neutral-n200 cursor-not-allowed",
                isSelected && "border-primary-p500 bg-primary-p50",
                optionProps?.className?.({ value, optionValue: option.value, disabled: isDisabled, className: option.className }),
                option.className,
              )}
            >
              <RadioGroupItem id={option.value} value={option.value} disabled={isDisabled} className="hidden" />

              <label
                {...labelProps}
                htmlFor={option.value}
                className={cn(
                  "w-full px-4 py-5 flex flex-row items-center justify-between gap-2 select-none",
                  option.disabled ? "cursor-not-allowed" : "cursor-pointer",
                  labelProps?.className,
                )}
              >
                {option.leftIcon}
                <div>{option.label}</div>
                {option.rightIcon}
              </label>
            </div>
          );
        })}
      </RadioGroup>
    </div>
  );
};

export default RadioSelect;
