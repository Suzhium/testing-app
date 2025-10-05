import { Suspense, lazy } from "react";
import { useNavigate } from "react-router-dom";

import { Async } from "@/components/async";
import Spin from "@/components/common/spin";
import ShowIf from "@/components/show-if";
import useBreakpoint, { Breakpoints } from "@/hooks/use-breakpoint";

const ContentDesktop = lazy(() => import("./content-desktop"));
const ContentMobile = lazy(() => import("./content-mobile"));

export const Component = () => {
  const breakpoint = useBreakpoint();
  const navigate = useNavigate();

  const goToChatPage = () => {
    navigate("/chat");
  };

  const goToVideoCallPage = () => {};

  const init = () => {};

  return (
    <Async request={init} skeleton={<Spin />}>
      <ShowIf condition={breakpoint > Breakpoints.sm}>
        <Suspense fallback={<Spin />}>
          <ContentDesktop goToChatPage={goToChatPage} goToVideoCallPage={goToVideoCallPage} />
        </Suspense>
      </ShowIf>

      <ShowIf condition={breakpoint <= Breakpoints.sm}>
        <Suspense fallback={<Spin />}>
          <ContentMobile goToChatPage={goToChatPage} goToVideoCallPage={goToVideoCallPage} />
        </Suspense>
      </ShowIf>
    </Async>
  );
};
