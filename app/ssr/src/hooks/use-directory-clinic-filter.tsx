"use client";

import { TClinicFilters, TFilterCategory, TFilterSelected } from "@/types/directories-clinics";
import { createParser, useQueryStates } from "nuqs";
import { ReactNode, createContext, useContext, useState } from "react";

type TDirectoryClinicFilterProps = {
  // The currently selected filters performed by the user
  value: TFilterSelected;

  // Callback function to update the currently selected filters performed by the user
  onChange: (value: TFilterSelected) => void;

  // The available filters that the user can select from, provided by the server
  options: TClinicFilters | null;

  // Callback function to update the available filters that the user can select from, provided by the server
  setOptions: (options: TClinicFilters | null) => void;
};

const categories: Array<TFilterCategory> = ["treatments", "languages", "locations"];
export const DIRECTORY_CLINIC_FILTER_SEPARATOR = ",";

const DirectoryClinicFilter = createContext<TDirectoryClinicFilterProps | undefined>(undefined);

export const DirectoryClinicFilterProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const filterParser = (category: TFilterCategory) =>
    createParser<TFilterSelected>({
      parse(queryValue) {
        const values = queryValue.split(DIRECTORY_CLINIC_FILTER_SEPARATOR).filter(Boolean);
        return values.map((value) => ({
          id: value,
          label: "",
          category,
        }));
      },
      serialize: (value) => {
        if (category === "locations") {
          return value.map((filter) => filter.label).join(DIRECTORY_CLINIC_FILTER_SEPARATOR);
        }

        return value.map((filter) => filter.id).join(DIRECTORY_CLINIC_FILTER_SEPARATOR);
      },
    });

  const getFilterObject = (category: TFilterCategory, id: string) => {
    return options?.[category]?.find((filter) => filter.value === id);
  };

  const [options, setOptions] = useState<TClinicFilters | null>(null);

  const [value, onChange] = useQueryStates(
    {
      treatments: filterParser("treatments").withDefault([]),
      languages: filterParser("languages").withDefault([]),
      locations: filterParser("locations").withDefault([]),
    },
    {
      shallow: true,
      history: "replace",
      urlKeys: {
        treatments: "treatment",
        languages: "lang",
        locations: "loc",
      }, // These urlKeys should match TFilterCategoryKey
    },
  );

  return (
    <DirectoryClinicFilter.Provider
      value={{
        options,
        setOptions,

        value: Object.values(value)
          .flat()
          .map((filter) => ({
            ...filter,
            label: getFilterObject(filter.category, filter.id)?.label || "",
          })),

        onChange: (value) => {
          const flattenedValue = Object.values(value).flat();

          onChange(
            categories.reduce(
              (acc, category) => {
                acc[category] = flattenedValue.filter((filter) => filter.category === category);
                return acc;
              },
              {} as Partial<Record<TFilterCategory, TFilterSelected>>,
            ),
          );
        },
      }}
    >
      {children}
    </DirectoryClinicFilter.Provider>
  );
};

export const useDirectoryClinicFilter = (): TDirectoryClinicFilterProps => {
  const context = useContext(DirectoryClinicFilter);
  if (!context) throw new Error("useDirectoryClinicFilter must be used within an DirectoryClinicFilterProvider");
  return context;
};
