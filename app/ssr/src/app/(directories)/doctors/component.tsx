"use client";

import { useApiGetDoctorListInfinite } from "@/api/directories/doctors";
import { AdaptiveContent } from "@/components/adaptive-content";
import HeaderMobile from "@/components/header-mobile";
import NavbarDesktop from "@/components/navbar-desktop";
import { SearchBar } from "@/components/search-bar";
import Spin from "@/components/spin";
import Wrapper from "@/components/wrapper";
import { DirectoryDoctorFilterProvider, useDirectoryDoctorFilter } from "@/hooks/use-directory-doctor-filter";
import { TCommonApiListResponse } from "@/types/common";
import { TDoctor, TDoctorFilters } from "@/types/directories-doctors";
import { useRouter } from "next/navigation";
import { useQueryState } from "nuqs";
import { type FC, Suspense, useEffect, useMemo, useState } from "react";
import PageMobile from "./components/mobile/page-mobile";
import PageDesktop from "./components/page-desktop";

type DoctorsPageComponentProps = {
  filters: TDoctorFilters;
  data: TCommonApiListResponse<TDoctor>;
};

// biome-ignore lint/correctness/noUnusedVariables: use this `data` for later
const Content: FC<DoctorsPageComponentProps> = ({ filters, data }) => {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useQueryState<string>("search", {
    defaultValue: "",
    parse: (value) => value.toString(),
    serialize: (value) => value.toString(),
  });
  const [debouncedQuery, setDebouncedQuery] = useState(""); // Debounced query state

  const { value, setOptions } = useDirectoryDoctorFilter();

  useEffect(() => {
    setOptions(filters);
  }, [filters.genders, filters.locations, filters.languages, filters.treatments]);

  const {
    data: dataClient,
    fetchNextPage,
    isFetchingNextPage,
    isFetching,
  } = useApiGetDoctorListInfinite({
    search: debouncedQuery,
    location: value
      .filter((item) => item.category === "locations")
      .map((item) => item.id)
      .join(","),
    language: value
      .filter((item) => item.category === "languages")
      .map((item) => item.id)
      .join(","),
    treatment: value
      .filter((item) => item.category === "treatments")
      .map((item) => item.id)
      .join(","),
    gender: value
      .filter((item) => item.category === "genders")
      .map((item) => item.id)
      .join(","),
  });

  const flatData = useMemo(() => (dataClient?.pages?.flatMap((page) => page.data) ?? []).filter(Boolean), [dataClient]);
  const totalRows = dataClient?.pages?.[0].total ?? 0;
  const totalFetchedRows = flatData?.length ?? 0;
  const allFetched = totalFetchedRows >= totalRows && totalRows > 0;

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
    <Wrapper withMobileNavbar>
      <NavbarDesktop />
      <HeaderMobile
        title="Find a Doctor"
        onClickBackButton={() => {
          if (window.history.length > 1) {
            router.back(); // Navigate back to the previous page
          } else {
            router.push("/accounts"); // Redirect to the fallback route (e.g., accounts) if no history is available
          }
        }}
      />
      <Suspense fallback={<Spin />}>
        <AdaptiveContent
          desktop={
            <PageDesktop
              data={flatData}
              totalRows={totalRows}
              allFetched={allFetched}
              fetchNextPage={fetchNextPage}
              isFetchingNextPage={isFetchingNextPage || isFetching}
              searchBarComponent={
                <SearchBar
                  mode="clearable"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery((e.target as HTMLInputElement).value)} // Update search query
                  onClear={() => setSearchQuery("")} // Clear the search query
                  placeholder="Search doctor name"
                />
              }
            />
          }
          mobile={
            <PageMobile
              data={flatData}
              totalRows={totalRows}
              allFetched={allFetched}
              fetchNextPage={fetchNextPage}
              isFetchingNextPage={isFetchingNextPage || isFetching}
              searchBarComponent={
                <SearchBar
                  mode="clearable"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery((e.target as HTMLInputElement).value)} // Update search query
                  onClear={() => setSearchQuery("")} // Clear the search query
                  placeholder="Search doctor name"
                />
              }
            />
          }
        />
      </Suspense>
    </Wrapper>
  );
};

const DoctorsPageComponent: FC<DoctorsPageComponentProps> = (props) => {
  return (
    <DirectoryDoctorFilterProvider>
      <Content {...props} />
    </DirectoryDoctorFilterProvider>
  );
};

export default DoctorsPageComponent;
