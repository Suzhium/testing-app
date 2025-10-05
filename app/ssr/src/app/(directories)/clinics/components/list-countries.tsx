"use client";

import { FC } from "react";

import ListBase from "@/app/(directories)/components/list-base";
import { useDirectoryClinicFilter } from "@/hooks/use-directory-clinic-filter";
import { TFilterSelected } from "@/types/directories-clinics";

type ListCountriesProps = {
  value: TFilterSelected;
  onChange: (value: TFilterSelected) => void;
  searchQuery?: string; // Make searchQuery optional
};

const ListCountries: FC<ListCountriesProps> = ({ value, onChange, searchQuery = "" }) => {
  const { options } = useDirectoryClinicFilter();
  if (!options) return null;

  const items: TFilterSelected = options.locations
    ? options.locations.map((item) => ({ category: "locations", label: item.label, id: item.value }))
    : [];

  // Filter items based on the search query (case insensitive)
  const filteredItems = items.filter((item) => item.label.toLowerCase().includes(searchQuery.toLowerCase()));

  return <ListBase items={filteredItems} value={value} onChange={onChange} />;
};

export default ListCountries;
