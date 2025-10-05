"use client";

import { Slot } from "@radix-ui/react-slot";
import { type VariantProps, cva } from "class-variance-authority";
import React, { useState, useEffect } from "react";

import { cn } from "@/lib/utils";
import { Icon } from "./icon";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

export type SearchBarProps = React.ComponentProps<"div"> &
  VariantProps<typeof searchBarVariants> &
  React.ComponentProps<"input"> & {
    asChild?: boolean;
    mode?: "default" | "clearable" | "counter";
    onClear?: () => void;
    counterMaxLength?: number;
    value: string;
  };

const searchBarVariants = cva(
  cn("border rounded-full h-10.5 px-2.5 py-1.5 flex flex-row items-center justify-items-center justify-center gap-3 w-full", ""),
  {
    variants: {
      variant: {
        outlined: "bg-neutral-n0 border-neutral-n500 group-focus-within:border-neutral-n700",
        filled: "bg-neutral-300 border-neutral-n500 group-focus-within:bg-neutral-700 group-focus-within:border-neutral-n700",
      },
    },
    defaultVariants: {
      variant: "outlined",
    },
  },
);

function SearchBar({
  className,
  variant,
  asChild = false,
  mode = "default",
  onClear,
  counterMaxLength = 0,
  value, // Accept the value prop from the parent
  ...props
}: SearchBarProps) {
  const [inputValue, setInputValue] = useState<string>(value || ""); // Initialize state with the value prop
  const Comp = asChild ? Slot : "div";

  // Synchronize inputValue with the value prop
  useEffect(() => {
    setInputValue(value || ""); // Update inputValue whenever the value prop changes
  }, [value]);

  // Throw an error if mode is "counter" but counterMaxLength is not set
  if (mode === "counter") {
    if (typeof counterMaxLength !== "number" || counterMaxLength <= 0) {
      throw new Error("`counterMaxLength` must be a number and greater than 0 when `mode` is set to 'counter'.");
    }
  }

  // Throw an error if mode is "clearable" but onClear is not set
  if (mode === "clearable" && !onClear) {
    throw new Error("`onClear` must be provided when `mode` is set to 'clearable'.");
  }

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(event.target.value); // Update state with the current input value
    props.onChange?.(event); // Call the parent-provided onChange handler if it exists
  };

  return (
    <div className="group w-full">
      <Comp
        data-slot="div"
        className={searchBarVariants({ variant, className })}
        role="search" // Add semantic role for search functionality
        aria-label="Search bar" // Provide an accessible label for the search bar
      >
        <div className="leading-[0]">
          <Icon
            className="text-neutral-n700 group-focus-within:text-neutral-n800"
            aria-hidden="true" // Mark the icon as decorative
          >
            search
          </Icon>
        </div>

        <Input
          className="border-none outline-0 ring-0 focus-visible:ring-0 shadow-none p-0 !text-[14px] !leading-[140%] !tracking-[0.5px] !font-normal h-auto rounded-none placeholder-neutral-n700"
          {...props}
          value={inputValue} // Bind the input value to the state
          onChange={handleInputChange} // Handle input changes
          placeholder={props.placeholder || "Search Input"} // Set placeholder to "Search Input" if not provided
          aria-label={props.placeholder || "Search Input"} // Set aria-label based on placeholder
          aria-describedby={mode === "counter" ? "character-counter" : undefined} // Link to the counter if in counter mode
          maxLength={mode === "counter" ? counterMaxLength : undefined} // Set maxLength only if mode is "counter"
        />

        {mode === "clearable" && inputValue.length > 0 && (
          <Button
            variant="icon"
            size="icon"
            className="!p-0 size-7"
            onClick={() => {
              const syntheticEvent = { target: { value: "" } } as React.ChangeEvent<HTMLInputElement>; // Create a synthetic event
              handleInputChange(syntheticEvent); // Call handleInputChange with the synthetic event
              onClear?.(); // Call the onClear function if provided
            }}
            aria-label="Clear search input" // Accessible label for the clear button
          >
            <Icon variant="filled" size="md" className="text-neutral-n600" aria-hidden="true">
              cancel
            </Icon>
          </Button>
        )}

        {mode === "counter" && (
          <div
            id="character-counter" // Add an ID for accessibility
            className="flex items-center justify-center"
            aria-live="polite" // Announce updates to assistive technologies
          >
            <span className="text-neutral-n700 text-[14px] leading-[140%] tracking-[0.5px] font-normal">
              {inputValue.length}/{counterMaxLength}
            </span>
          </div>
        )}
      </Comp>
    </div>
  );
}

export { SearchBar, searchBarVariants };
