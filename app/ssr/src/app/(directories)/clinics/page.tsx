import { fetchClinicFilters, fetchClinicList } from "@/api/ssr/directories/clinics";
import { DIRECTORY_CLINIC_FILTER_SEPARATOR } from "@/hooks/use-directory-clinic-filter";
import { enumToCapitalizedWord, formatLocation } from "@/lib/string";
import { TCommonApiListResponse, TCommonApiResponse } from "@/types/common";
import { TClinic, TClinicFilters, TFilterCategoryKey } from "@/types/directories-clinics";
import ClinicsPageComponent from "./component";

type TKey = TFilterCategoryKey | "page" | "search" | string;
type ClinicsPageProps = {
  searchParams: Promise<{ [key: TKey]: string | undefined }>; // Define the type for query params
};

export const dynamic = "force-dynamic";
const limit = Number.parseInt(process.env.NEXT_PUBLIC_PAGINATION_LIMIT || "10", 10); // Default to limit 10

const ClinicsPage = async (props: ClinicsPageProps) => {
  const searchParams = await props.searchParams; // Resolve the promise
  const page = Number.parseInt((searchParams.page as string) || "1", 10); // Default to page 1
  const treatment = Array.isArray(searchParams.treatment)
    ? searchParams.treatment.join(",")
    : searchParams.treatment
      ? searchParams.treatment.split(DIRECTORY_CLINIC_FILTER_SEPARATOR).join(",")
      : "";
  const language = Array.isArray(searchParams.lang)
    ? searchParams.lang.join(",")
    : searchParams.lang
      ? searchParams.lang.split(DIRECTORY_CLINIC_FILTER_SEPARATOR).join(",")
      : "";
  const location = Array.isArray(searchParams.loc)
    ? searchParams.loc.join(",")
    : searchParams.loc
      ? searchParams.loc.split(DIRECTORY_CLINIC_FILTER_SEPARATOR).join(",")
      : "";

  // INFO: `genders` are not used for clinics, but are kept for compatibility, since they are used for doctors and the same filter component is used for both
  const gender = typeof searchParams.gender === "string" ? searchParams.gender.split(DIRECTORY_CLINIC_FILTER_SEPARATOR).join(",") : "";
  const search = Array.isArray(searchParams.search) ? searchParams.search.join(",") : searchParams.search;

  let filters: TCommonApiResponse<TClinicFilters>;
  let clinicData: TCommonApiListResponse<TClinic>;

  try {
    const [response, responseClinics] = await Promise.all([
      fetchClinicFilters(),
      fetchClinicList({ limit, page, location, treatment, language, gender, search }),
    ]);

    filters = {
      ...response,
      data: {
        // INFO: `genders` are not used for clinics, but are kept for compatibility, since they are used for doctors and the same filter component is used for both
        genders: response.data.genders
          ? response.data.genders
          : response.data.gender
            ? response.data.gender.map((item) => ({ value: item, label: enumToCapitalizedWord(item) }))
            : [],
        locations: response.data.locations
          ? response.data.locations
          : response.data.location
            ? response.data.location.map((item) => ({ value: item, label: formatLocation(item) }))
            : [],
        languages: response.data.languages
          ? response.data.languages.map((item) => (typeof item === "string" ? { value: item, label: enumToCapitalizedWord(item) } : item))
          : [],
        treatments: response.data.treatments
          ? response.data.treatments.map((item) => (typeof item === "string" ? { value: item, label: enumToCapitalizedWord(item) } : item))
          : [],
      },
    };

    clinicData = responseClinics;
  } catch (error) {
    console.error("Failed to fetch clinic filters:", error);
    filters = {
      data: {
        // INFO: `genders` are not used for clinics, but are kept for compatibility, since they are used for doctors and the same filter component is used for both
        genders: [],
        languages: [],
        locations: [],
        treatments: [],
      },
      code: 500,
      message: "Failed to fetch clinic filters",
    };

    clinicData = {
      data: [],
      total: 0,
      page: 1,
      limit: 10,
      total_page: 0,
      code: 500,
      message: "Failed to fetch clinic data",
    };
  }

  return <ClinicsPageComponent filters={filters.data} data={clinicData} />;
};

export default ClinicsPage;
