"use client";

import { useApiGetDoctorDetail } from "@/api/directories/doctors";
import { AdaptiveContent } from "@/components/adaptive-content";
import HeaderMobile from "@/components/header-mobile";
import NavbarDesktop from "@/components/navbar-desktop";
import Spin from "@/components/spin";
import Wrapper from "@/components/wrapper";
import { useParams } from "next/navigation";
import { type FC, Suspense, useState } from "react";
import PageMobile from "./components/mobile/page-mobile";
import PageDesktop from "./components/page-desktop";

type DoctorDetailPageComponentProps = {};

const DoctorDetailPageComponent: FC<DoctorDetailPageComponentProps> = () => {
  const params = useParams();
  const { slug } = params;

  const [isTitleInView, setIsTitleInView] = useState(true);

  const { data, isFetching } = useApiGetDoctorDetail({
    slug: Array.isArray(slug) ? slug[0] : slug || "",
    opts: { enabled: !!slug },
  });

  if (isFetching) return <Spin />;
  if (!data) return null;

  return (
    <Wrapper>
      <NavbarDesktop />
      {!isTitleInView && <HeaderMobile title={data?.data.full_name} />}

      <Suspense fallback={<Spin />}>
        <AdaptiveContent
          desktop={<PageDesktop data={data?.data} />}
          mobile={<PageMobile data={data?.data} onTitleViewChange={(inView) => setIsTitleInView(inView)} />}
        />
      </Suspense>
    </Wrapper>
  );
};

export default DoctorDetailPageComponent;
