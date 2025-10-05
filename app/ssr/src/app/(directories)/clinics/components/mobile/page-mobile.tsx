"use client";

import BlockLoadMore from "@/app/(directories)/components/block-load-more";
import { Text } from "@/components/ui/text";
import { TClinic } from "@/types/directories-clinics";
import { type FC, Fragment, ReactNode } from "react";
import BlockNoClinic from "../block-no-clinic";
import CardClinic from "../card-clinic";
import CardClinicLoading from "../card-clinic-loading";
import BlockClinicFilter from "./block-clinic-filter";

type PageMobileProps = {
  data: Array<TClinic>;
  totalRows: number;
  allFetched: boolean;
  fetchNextPage: () => void;
  isFetchingNextPage: boolean;
  searchBarComponent: ReactNode;
};

const PageMobile: FC<PageMobileProps> = ({ data, totalRows, allFetched, fetchNextPage, isFetchingNextPage, searchBarComponent }) => {
  const totalAsLabel = `${totalRows} Result${totalRows > 1 ? "s" : ""}`;
  const hasNoData = !isFetchingNextPage && totalRows === 0;

  return (
    <div className="px-0 py-3">
      <div className="space-y-2">
        <div className="px-4">{searchBarComponent}</div>

        <BlockClinicFilter className="py-2 px-4" />

        <div className="px-4">
          <Text variant="overline">{totalAsLabel}</Text>
        </div>

        {/* TODO Remove this */}
        {/* {debouncedQuery && JSON.stringify({ searchFor: debouncedQuery })} */}

        <div className="grid grid-cols-1 tablet:grid-cols-2 gap-4 px-4">
          {data &&
            data.length >= 1 &&
            data.map((clinic, clinicIndex) => (
              <Fragment key={`${clinic.id}-${clinicIndex}`}>
                <CardClinic data={clinic} />
              </Fragment>
            ))}

          {/* biome-ignore lint/suspicious/noArrayIndexKey: only for loading */}
          {isFetchingNextPage && Array.from({ length: 4 }).map((_, index) => <CardClinicLoading key={index} />)}

          {hasNoData && <BlockNoClinic />}

          <BlockLoadMore allFetched={allFetched} fetchNextPage={fetchNextPage} isFetchingNextPage={isFetchingNextPage} hasNoData={hasNoData} />
        </div>
      </div>
    </div>
  );
};

export default PageMobile;
