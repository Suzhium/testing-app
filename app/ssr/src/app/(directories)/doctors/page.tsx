import { fetchDoctorFilters, fetchDoctorList } from "@/api/ssr/directories/doctors";
import { DIRECTORY_DOCTOR_FILTER_SEPARATOR } from "@/hooks/use-directory-doctor-filter";
import { enumToCapitalizedWord, formatLocation } from "@/lib/string";
import { TCommonApiListResponse, TCommonApiResponse } from "@/types/common";
import { TDoctor, TDoctorFilters, TFilterCategoryKey } from "@/types/directories-doctors";
import DoctorsPageComponent from "./component";

type TKey = TFilterCategoryKey | "page" | "search" | string;
type DoctorsPageProps = {
  searchParams: Promise<{ [key: TKey]: string | undefined }>; // Define the type for query params
};

export const dynamic = "force-dynamic";
const limit = Number.parseInt(process.env.NEXT_PUBLIC_PAGINATION_LIMIT || "10", 10); // Default to limit 10

const DoctorsPage = async (props: DoctorsPageProps) => {
  const searchParams = await props.searchParams; // Resolve the promise
  const page = Number.parseInt((searchParams.page as string) || "1", 10); // Default to page 1
  const treatment = Array.isArray(searchParams.treatment)
    ? searchParams.treatment.join(",")
    : searchParams.treatment
      ? searchParams.treatment.split(DIRECTORY_DOCTOR_FILTER_SEPARATOR).join(",")
      : "";
  const language = Array.isArray(searchParams.lang)
    ? searchParams.lang.join(",")
    : searchParams.lang
      ? searchParams.lang.split(DIRECTORY_DOCTOR_FILTER_SEPARATOR).join(",")
      : "";
  const location = Array.isArray(searchParams.loc)
    ? searchParams.loc.join(",")
    : searchParams.loc
      ? searchParams.loc.split(DIRECTORY_DOCTOR_FILTER_SEPARATOR).join(",")
      : "";
  const gender = typeof searchParams.gender === "string" ? searchParams.gender.split(DIRECTORY_DOCTOR_FILTER_SEPARATOR).join(",") : "";
  const search = Array.isArray(searchParams.search) ? searchParams.search.join(",") : searchParams.search;

  let filters: TCommonApiResponse<TDoctorFilters>;
  let doctorData: TCommonApiListResponse<TDoctor>;

  try {
    const [response, responseDoctors] = await Promise.all([
      fetchDoctorFilters(),
      fetchDoctorList({ limit, page, location, treatment, language, gender, search }),
    ]);

    filters = {
      ...response,
      data: {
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

    doctorData = responseDoctors;
  } catch (error) {
    console.error("Failed to fetch doctor filters:", error);
    filters = {
      data: {
        genders: [],
        languages: [],
        locations: [],
        treatments: [],
      },
      code: 500,
      message: "Failed to fetch doctor filters",
    };

    doctorData = {
      data: [],
      total: 0,
      page: 1,
      limit: 10,
      total_page: 0,
      code: 500,
      message: "Failed to fetch doctor data",
    };
  }

  return <DoctorsPageComponent filters={filters.data} data={doctorData} />;
};

export default DoctorsPage;
