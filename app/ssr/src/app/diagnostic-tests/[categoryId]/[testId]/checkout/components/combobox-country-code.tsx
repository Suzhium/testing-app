"use client";

import { Check, ChevronsUpDown } from "lucide-react";
import * as React from "react";

import { Button } from "@/components/ui/button";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

import { ICountryCurrencyAtom } from "@/atoms";
import { Text } from "@/components/ui/text";
import type { FC } from "react";

type ComboboxCountryCodeProps = {
  isLoading?: boolean;
  options: ICountryCurrencyAtom[];
  value?: ICountryCurrencyAtom | null;
  onChange?: (option: ICountryCurrencyAtom | null) => void;
};

const ComboboxCountryCode: FC<ComboboxCountryCodeProps> = ({ isLoading = false, options, value: controlledValue, onChange }) => {
  const [open, setOpen] = React.useState(false);
  const isControlled = controlledValue !== undefined && onChange !== undefined;
  const [uncontrolledValue, setUncontrolledValue] = React.useState<ICountryCurrencyAtom | null>(null);

  const value = isControlled ? controlledValue : uncontrolledValue;

  const handleSelect = (selectedOption: ICountryCurrencyAtom | null) => {
    if (isControlled) {
      onChange?.(selectedOption);
    } else {
      setUncontrolledValue(selectedOption);
    }
    setOpen(false);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          disabled={isLoading}
          variant="secondary_grey"
          role="combobox"
          aria-expanded={open}
          className="w-full justify-between rounded-md p-4 h-14 border-input font-normal tracking-normal min-w-0"
        >
          <Text variant="body2" className="truncate max-w-[80%] block text-left tracking-none">
            {value ? (
              `+${options.find((option) => option.value.trim() === value?.value.trim())?.value}`
            ) : (
              <span className="text-muted-foreground">Country Code*</span>
            )}
          </Text>
          <ChevronsUpDown className="opacity-50 flex-shrink-0" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0">
        <Command>
          <CommandInput placeholder="Search country..." className="h-9" />
          <CommandList>
            <CommandEmpty>No country found.</CommandEmpty>
            <CommandGroup>
              {options
                .slice()
                .sort((a, b) => a.label.localeCompare(b.label))
                .map((option, index) => (
                  <CommandItem key={`${option.value}-${index}`} value={JSON.stringify(option)} onSelect={() => handleSelect(option)}>
                    <div className="line-clamp-1">{option.label}</div>
                    <Check className={cn("ml-auto", value?.value.trim() === option.value ? "opacity-100" : "opacity-0")} />
                  </CommandItem>
                ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
};

export default ComboboxCountryCode;
