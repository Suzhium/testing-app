import { useAtom } from "jotai";
import { Suspense, lazy } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { membershipAtom, shopAtom } from "@/atoms";
import { appointmentFormAtom } from "@/atoms/appointment";
import { Async } from "@/components/async";
import ShowIf from "@/components/show-if";
import { Breakpoints, useBreakpoint } from "@/hooks/use-breakpoint";

const CheckoutConfirmationDesktop = lazy(() => import("@/components/care/desktop/checkout/components/CheckoutConfirmation"));
const CheckoutConfirmationMobile = lazy(() => import("@/components/care/mobile/checkout/components/CheckoutConfirmation"));

export function Component() {
  // State
  const { data } = useParams();
  const [appointmentForm, setAppointmentForm] = useAtom(appointmentFormAtom);
  const [shop] = useAtom(shopAtom);
  const [membership] = useAtom(membershipAtom);

  // Hooks
  const navigate = useNavigate();
  const breakpoint = useBreakpoint();

  // Functions
  const init = async () => {
    try {
      if (!data) {
        navigate("/care/video-call/schedule", { replace: true });
        return;
      }

      try {
        // Decode base64 to string
        const decodedString = atob(data.replaceAll("SINGLESLASH", "/"));

        // Parse the JSON string
        const decodedData = JSON.parse(decodedString);

        // Update appointment form with decoded data
        setAppointmentForm((prevForm) => ({
          ...prevForm,
          ...decodedData,
          isInitialized: true,
        }));
      } catch (decodeError) {
        console.error("Failed to decode URL data:", decodeError);
        navigate("/care/video-call/schedule", { replace: true });
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <Async request={init}>
      <ShowIf condition={breakpoint <= Breakpoints.sm}>
        <Suspense>
          <CheckoutConfirmationMobile
            shop={shop}
            appointmentForm={appointmentForm}
            setAppointmentForm={setAppointmentForm}
            membership={membership}
            navigate={navigate}
          />
        </Suspense>
      </ShowIf>
      <ShowIf condition={breakpoint > Breakpoints.sm}>
        <Suspense>
          <CheckoutConfirmationDesktop
            shop={shop}
            appointmentForm={appointmentForm}
            setAppointmentForm={setAppointmentForm}
            membership={membership}
            navigate={navigate}
          />
        </Suspense>
      </ShowIf>
    </Async>
  );
}
