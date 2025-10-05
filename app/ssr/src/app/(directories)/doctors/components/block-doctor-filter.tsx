"use client";

import { SearchBar } from "@/components/search-bar";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { TFilterSelected } from "@/types/directories-doctors";
import { FC, useEffect, useRef, useState } from "react";
import ListCountries from "./list-countries";
import ListGenders from "./list-genders";
import ListLanguages from "./list-languages";
import ListTreatments from "./list-treatments";

type BlockDoctorFilterProps = {
  className?: string;
  value: TFilterSelected;
  onChange: (value: TFilterSelected) => void;
};

const Trigger = ({ label }: { label: string }) => (
  <Text asChild variant="subheading" className="!py-3.125 cursor-pointer  hover:no-underline">
    <AccordionTrigger>{label}</AccordionTrigger>
  </Text>
);

const Content = ({
  collapsible,
  itemHeight, // Height of each item in pixels (e.g., 2.5rem = 40px)
  visibleItemCount, // Number of items to display when collapsed
  children,
}: { collapsible?: true; itemHeight: number; visibleItemCount: number; children: React.ReactNode }) => {
  const [showAll, setShowAll] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const [listHeight, setListHeight] = useState(0);
  const visibleListHeight = itemHeight * visibleItemCount;

  useEffect(() => {
    requestAnimationFrame(() => {
      const h = contentRef.current?.scrollHeight || 0;
      setListHeight(h);
    });
  }, []);

  return (
    <div>
      <div
        ref={contentRef}
        style={
          collapsible
            ? {
                maxHeight: showAll ? `${listHeight}px` : `${visibleListHeight}px`,
                overflow: "hidden",
                transition: "max-height 0.3s ease",
              }
            : {}
        }
      >
        {children}
      </div>

      {collapsible && listHeight > visibleListHeight && (
        <Button
          className="mt-2 font-semibold"
          size="xs"
          variant="tertiary_2"
          onClick={() => {
            setShowAll((prev) => !prev);
          }}
        >
          {showAll ? "Show Less" : "Show More"}
        </Button>
      )}
    </div>
  );
};

const BlockDoctorFilter: FC<BlockDoctorFilterProps> = ({ className, value, onChange }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState(""); // Debounced query state

  // Debounce logic for searchQuery
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedQuery(searchQuery); // Update debounced query after 300ms
    }, 300); // Reduced debounce delay to 300ms

    return () => {
      clearTimeout(handler); // Clear timeout if searchQuery changes before 300ms
    };
  }, [searchQuery]);

  return (
    <aside className={className}>
      <Accordion className="w-full" type="multiple" defaultValue={["filter-treatments", "filter-languages", "filter-gender", "filter-countries"]}>
        <AccordionItem value="filter-treatments">
          <Trigger label="Treatment" />
          <AccordionContent>
            <Content collapsible itemHeight={56} visibleItemCount={5}>
              <ListTreatments value={value} onChange={onChange} />
            </Content>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="filter-languages">
          <Trigger label="Language" />
          <AccordionContent>
            <Content collapsible itemHeight={40} visibleItemCount={5}>
              <ListLanguages value={value} onChange={onChange} />
            </Content>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="filter-gender">
          <Trigger label="Gender" />
          <AccordionContent>
            <Content collapsible itemHeight={40} visibleItemCount={5}>
              <ListGenders value={value} onChange={onChange} />
            </Content>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="filter-countries">
          <Trigger label="Location" />
          <AccordionContent>
            <Content collapsible itemHeight={40} visibleItemCount={5}>
              <SearchBar
                mode="clearable"
                value={searchQuery}
                onChange={(e) => setSearchQuery((e.target as HTMLInputElement).value)} // Update search query
                onClear={() => setSearchQuery("")} // Clear the search query
                placeholder="Search location"
                className="mb-2"
              />
              <ListCountries value={value} onChange={onChange} searchQuery={debouncedQuery} />
            </Content>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </aside>
  );
};

export default BlockDoctorFilter;
