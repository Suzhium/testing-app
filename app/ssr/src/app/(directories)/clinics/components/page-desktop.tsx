"use client";

import BlockLoadMore from "@/app/(directories)/components/block-load-more";
import { Chip } from "@/components/chip";
import Container from "@/components/container";
import { Icon } from "@/components/icon";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { useDirectoryClinicFilter } from "@/hooks/use-directory-clinic-filter";
import { TClinic, TFilterSelected } from "@/types/directories-clinics";
import { type FC, Fragment, ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import BlockClinicFilter from "./block-clinic-filter";
import BlockNoClinic from "./block-no-clinic";
import CardClinic from "./card-clinic";
import CardClinicLoading from "./card-clinic-loading";

type PageDesktopProps = {
  data: Array<TClinic>;
  totalRows: number;
  allFetched: boolean;
  fetchNextPage: () => void;
  isFetchingNextPage: boolean;
  searchBarComponent: ReactNode;
};

const PageDesktop: FC<PageDesktopProps> = ({ data, totalRows, allFetched, fetchNextPage, isFetchingNextPage, searchBarComponent }) => {
  const { value, onChange } = useDirectoryClinicFilter();
  const noOfSelectedFilters = value.length;

  const contentRef = useRef<HTMLDivElement>(null);
  const [maxHeight, setMaxHeight] = useState("0px");

  useEffect(() => {
    if (contentRef.current) {
      setMaxHeight(noOfSelectedFilters > 0 ? `${contentRef.current.scrollHeight}px` : "0px");
    }
  }, [value]);

  const totalAsLabel = `${totalRows} Result${totalRows > 1 ? "s" : ""}`;
  const hasNoData = !isFetchingNextPage && totalRows === 0;

  return (
    <Container className="p-0 tablet:px-8 tablet:pt-8 desktop-lg:px-19 desktop-lg:py-15">
      <div className="grid grid-cols-12 desktop:grid-cols-4 gap-11">
        <aside className="col-span-4 desktop:col-span-1">
          <div ref={contentRef} className="overflow-hidden transition-all duration-200" style={{ maxHeight }}>
            <div>
              <div className="flex flex-row flex-wrap items-center justify-between w-full gap-x-2">
                <Text as="div" variant="subheading" className="!py-3.125 cursor-pointer space-x-1 ">
                  <span>Selected</span>
                  <span>Filters</span>
                  {noOfSelectedFilters > 0 && <span>({noOfSelectedFilters})</span>}
                </Text>

                <Button variant="tertiary_2" size="sm" className="px-0 font-semibold" onClick={() => onChange([])}>
                  Clear All
                </Button>
              </div>

              <div>
                {value.map((filter) => {
                  const { id, label, category } = filter;

                  return (
                    <Chip
                      key={`${category}-${id}`}
                      variant="filled"
                      parentClassName="inline-block mr-2 mb-2"
                      textClassName="line-clamp-1"
                      label={label || id || ""}
                      trailingIcon={
                        <Button
                          className="bg-transparent"
                          variant="icon"
                          size="icon_xs"
                          onClick={() => {
                            onChange(value.filter((item) => item.id !== id) as TFilterSelected);
                            document.querySelector("html")?.scrollTo({ top: 0, behavior: "smooth" });
                          }}
                        >
                          <Icon size="sm">close</Icon>
                        </Button>
                      }
                    />
                  );
                })}
              </div>
            </div>
          </div>

          <BlockClinicFilter value={value} onChange={onChange} />
        </aside>

        <main className="flex flex-col items-stretch col-span-8 gap-6 desktop:col-span-3">
          <Text variant="h4">Find a Clinic</Text>

          {searchBarComponent}

          <section className="space-y-4">
            <div>
              <Text variant="overline">{totalAsLabel}</Text>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {data &&
                data.length >= 1 &&
                data.map((clinic, clinicIndex) => (
                  <Fragment key={`${clinic.id}-${clinicIndex}`}>
                    <CardClinic data={clinic} />
                  </Fragment>
                ))}

              {/* biome-ignore lint/suspicious/noArrayIndexKey: only for loading */}
              {isFetchingNextPage && Array.from({ length: 6 }).map((_, index) => <CardClinicLoading key={index} />)}

              {hasNoData && <BlockNoClinic />}
            </div>
          </section>

          <BlockLoadMore allFetched={allFetched} fetchNextPage={fetchNextPage} isFetchingNextPage={isFetchingNextPage} hasNoData={hasNoData} />
        </main>
      </div>
    </Container>
  );
};

export default PageDesktop;
