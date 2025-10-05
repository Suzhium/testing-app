import { type FC, Suspense, lazy } from "react";

import type { ActivityDetailProps } from "@/components/activity/interface";
import Spin from "@/components/common/spin";
import ShowIf from "@/components/show-if";

const ActivityProductDetail = lazy(() => import("@/components/activity/desktop/detail/ProductDetail"));
const ActivityAppointmentDetail = lazy(() => import("@/components/activity/desktop/detail/AppointmentDetail"));
const ActivityTestDetail = lazy(() => import("@/components/activity/desktop/detail/TestDetail"));
const ActivityCourseDetail = lazy(() => import("@/components/activity/desktop/detail/ActivityCourseDetail"));

export const ContentDesktop: FC<ActivityDetailProps> = (props) => {
  const { cart } = props;

  return (
    <>
      <ShowIf condition={cart.kind === "product"}>
        <Suspense fallback={<Spin />}>
          <ActivityProductDetail {...props} />
        </Suspense>
      </ShowIf>
      <ShowIf condition={cart.kind === "appointment"}>
        <Suspense fallback={<Spin />}>
          <ActivityAppointmentDetail {...props} />
        </Suspense>
      </ShowIf>
      <ShowIf condition={cart.kind === "test"}>
        <Suspense fallback={<Spin />}>
          <ActivityTestDetail {...props} />
        </Suspense>
      </ShowIf>
      <ShowIf condition={cart.kind === "course"}>
        <Suspense fallback={<Spin />}>
          <ActivityCourseDetail {...props} />
        </Suspense>
      </ShowIf>
    </>
  );
};

export default ContentDesktop;
