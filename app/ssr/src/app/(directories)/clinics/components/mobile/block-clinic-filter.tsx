"use client";

import { Chip } from "@/components/chip";
import ScrollAreaWithoutScrollbar from "@/components/scroll-area-without-scrollbar";
import { Text } from "@/components/ui/text";
import { useDirectoryClinicFilter } from "@/hooks/use-directory-clinic-filter";
import { cn } from "@/lib/utils";
import { TFilterCategory, TFilterSelected } from "@/types/directories-clinics";
import { type FC, useState } from "react";
import SheetFilterCountry from "./sheet-filter-country";
import SheetFilterLanguage from "./sheet-filter-language";
import SheetFilterTreatment from "./sheet-filter-treatment";

type BlockClinicFilterProps = { className: string };

const ChipLabel = ({ text, length }: { text: string; length: number }) => {
  const labels = [text];
  if (length > 0) {
    labels.push(`(${length > 9 ? "9+" : length})`);
  }

  return (
    <Text variant="body2" className={cn(length > 0 && "font-medium text-primary-p500")}>
      {labels.join(" ")}
    </Text>
  );
};

const BlockClinicFilter: FC<BlockClinicFilterProps> = ({ className }) => {
  const [dialogOpen, setDialogOpen] = useState<TFilterCategory | null>(null);
  const { value } = useDirectoryClinicFilter();
  const { treatments, languages, locations } = value.reduce(
    (acc, item) => {
      if (item.category === "treatments") acc.treatments.push(item);
      else if (item.category === "languages") acc.languages.push(item);
      else if (item.category === "locations") acc.locations.push(item);

      return acc;
    },
    { treatments: [] as TFilterSelected, languages: [] as TFilterSelected, locations: [] as TFilterSelected },
  );

  return (
    <ScrollAreaWithoutScrollbar orientation="horizontal" className={cn("flex space-x-2", className)}>
      <div>
        <Chip
          as="button"
          onClick={() => setDialogOpen("treatments")}
          label={<ChipLabel text="Treatment" length={treatments.length} />}
          className={cn("cursor-pointer", treatments.length > 0 && "bg-primary-p50 border-primary-p300")}
        />
        <SheetFilterTreatment open={dialogOpen === "treatments"} setOpen={() => setDialogOpen(null)} />
      </div>

      <div>
        <Chip
          as="button"
          onClick={() => setDialogOpen("languages")}
          label={<ChipLabel text="Language" length={languages.length} />}
          className={cn("cursor-pointer", languages.length > 0 && "bg-primary-p50 border-primary-p300")}
        />
        <SheetFilterLanguage open={dialogOpen === "languages"} setOpen={() => setDialogOpen(null)} />
      </div>

      <div>
        <Chip
          as="button"
          onClick={() => setDialogOpen("locations")}
          label={<ChipLabel text="Location" length={locations.length} />}
          className={cn("cursor-pointer", locations.length > 0 && "bg-primary-p50 border-primary-p300")}
        />
        <SheetFilterCountry open={dialogOpen === "locations"} setOpen={() => setDialogOpen(null)} />
      </div>
    </ScrollAreaWithoutScrollbar>
  );
};

export default BlockClinicFilter;
