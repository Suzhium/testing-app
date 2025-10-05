"use client";

import { TDoctorFilters, TFilterCategory, TFilterSelected } from "@/types/directories-doctors";
import { createParser, useQueryStates } from "nuqs";
import { ReactNode, createContext, useContext, useState } from "react";

type TDirectoryDoctorFilterProps = {
  // The currently selected filters performed by the user
  value: TFilterSelected;

  // Callback function to update the currently selected filters performed by the user
  onChange: (value: TFilterSelected) => void;

  // The available filters that the user can select from, provided by the server
  options: TDoctorFilters | null;

  // Callback function to update the available filters that the user can select from, provided by the server
  setOptions: (options: TDoctorFilters | null) => void;
};

const categories: Array<TFilterCategory> = ["treatments", "languages", "genders", "locations"];
export const DIRECTORY_DOCTOR_FILTER_SEPARATOR = ",";

const DirectoryDoctorFilter = createContext<TDirectoryDoctorFilterProps | undefined>(undefined);

export const DirectoryDoctorFilterProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const filterParser = (category: TFilterCategory) =>
    createParser<TFilterSelected>({
      parse(queryValue) {
        const values = queryValue.split(DIRECTORY_DOCTOR_FILTER_SEPARATOR).filter(Boolean);
        return values.map((value) => ({
          id: value,
          label: "",
          category,
        }));
      },
      serialize: (value) => {
        return value.map((filter) => filter.id).join(DIRECTORY_DOCTOR_FILTER_SEPARATOR);
      },
    });

  const getFilterObject = (category: TFilterCategory, id: string) => {
    return options?.[category]?.find((filter) => filter.value === id);
  };

  const [options, setOptions] = useState<TDoctorFilters | null>(null);

  const [value, onChange] = useQueryStates(
    {
      treatments: filterParser("treatments").withDefault([]),
      languages: filterParser("languages").withDefault([]),
      genders: filterParser("genders").withDefault([]),
      locations: filterParser("locations").withDefault([]),
    },
    {
      shallow: true,
      history: "replace",
      urlKeys: { treatments: "treatment", languages: "lang", genders: "gender", locations: "loc" }, // These urlKeys should match TFilterCategoryKey
    },
  );

  return (
    <DirectoryDoctorFilter.Provider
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
    </DirectoryDoctorFilter.Provider>
  );
};

export const useDirectoryDoctorFilter = (): TDirectoryDoctorFilterProps => {
  const context = useContext(DirectoryDoctorFilter);
  if (!context) throw new Error("useDirectoryDoctorFilter must be used within an DirectoryDoctorFilterProvider");
  return context;
};
