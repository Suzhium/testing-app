"use client";

import BlockLoadMore from "@/app/(directories)/components/block-load-more";
import BlockNoDoctor from "@/app/(directories)/doctors/components/block-no-doctor";
import { Text } from "@/components/ui/text";
import { TDoctor } from "@/types/directories-doctors";
import { type FC, Fragment, ReactNode } from "react";
import CardDoctor from "../card-doctor";
import CardDoctorLoading from "../card-doctor-loading";
import BlockDoctorFilter from "./block-doctor-filter";

type PageMobileProps = {
  data: Array<TDoctor>;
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

        <BlockDoctorFilter className="py-2 px-4" />

        <div className="px-4">
          <Text variant="overline">{totalAsLabel}</Text>
        </div>

        <div className="grid grid-cols-1 tablet:grid-cols-2 gap-4 px-4">
          {data &&
            data.length >= 1 &&
            data.map((doctor, doctorIndex) => (
              <Fragment key={`${doctor.id}-${doctorIndex}`}>
                <CardDoctor data={doctor} />
              </Fragment>
            ))}

          {/* biome-ignore lint/suspicious/noArrayIndexKey: only for loading */}
          {isFetchingNextPage && Array.from({ length: 4 }).map((_, index) => <CardDoctorLoading key={index} />)}

          {/* TODO Update this with the illustration */}
          {hasNoData && <BlockNoDoctor />}

          <BlockLoadMore allFetched={allFetched} fetchNextPage={fetchNextPage} isFetchingNextPage={isFetchingNextPage} hasNoData={hasNoData} />
        </div>
      </div>
    </div>
  );
};

export default PageMobile;
