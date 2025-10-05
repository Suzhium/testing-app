import { useAtom } from "jotai";
import momentTimezone from "moment-timezone";
import { Suspense, lazy, useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import { useCopyToClipboard } from "usehooks-ts";

import { shopAtom } from "@/atoms";
import { appointmentFormAtom } from "@/atoms/appointment";
import { Async } from "@/components/async";
import Spin from "@/components/common/spin";
import ShowIf from "@/components/show-if";
import useBreakpoint, { Breakpoints } from "@/hooks/use-breakpoint";
import type { IAppointmentDetailsSchema, ICart } from "@/models";
import { usePaymentGetCartByIdQuery } from "@/query";
import { useGetAppointmentDetail } from "@/query/appointment/get-appointment-detail";

const ContentDesktop = lazy(() => import("./content-desktop"));
const ContentMobile = lazy(() => import("./content-mobile"));

export const Component = () => {
  // Hooks
  const breakpoint = useBreakpoint();
  const navigate = useNavigate();
  const { state } = useLocation();
  const [, copy] = useCopyToClipboard();
  const { id } = useParams();

  // State
  const [shop] = useAtom(shopAtom);
  const [appointmentForm, setAppointmentForm] = useAtom(appointmentFormAtom);
  const [cart, setCart] = useState<ICart>(state?.cart || ({} as ICart));
  const [appointmentDetail, setAppointmentDetail] = useState<Partial<IAppointmentDetailsSchema>>({});
  const [showPopup, setShowPopup] = useState<boolean>(false);

  // Query
  const getCartQuery = usePaymentGetCartByIdQuery();
  const getAppointmentDetail = useGetAppointmentDetail();

  // Computed state
  const products = cart?.products?.filter((product) => product.category === "Product") || [];
  const services = cart?.products?.filter((product) => product.category === "Service") || [];

  const totalProductPrice = products.reduce((acc, cur) => acc + cur.final_price, 0) / 100.0;
  const totalProductMembershipDiscount = products.reduce((acc, cur) => acc + cur.original_price, 0) / 100.0;
  const totalServicePrice = services.reduce((acc, cur) => acc + cur.final_price, 0) / 100.0;
  const totalServiceMembershipDiscount = services.reduce((acc, cur) => acc + cur.original_price, 0) / 100.0;
  const totalShipping = (cart?.shipping || []).reduce((acc, val) => acc + val.amount_cents, 0) / 100.0;
  const totalMembershipDiscount = totalProductPrice + totalServicePrice - totalProductMembershipDiscount - totalServiceMembershipDiscount;
  const totalOriginalPrice =
    (products.reduce((acc, cur) => acc + cur.original_price, 0) + services.reduce((acc, cur) => acc + cur.original_price, 0)) / 100.0;

  useEffect(() => {
    document.body.style.backgroundColor = "#F7F8FA";

    return () => {
      document.body.style.backgroundColor = "unset";
    };
  }, []);

  // Functions
  const handleCopy = (text: string) => {
    copy(text)
      .then(() => {
        toast.success("Copied to clipboard");
      })
      .catch((error) => {
        console.error("Failed to copy!", error);
      });
  };

  const fetchAppointment = async (appointment_id: string) => {
    const { data } = await getAppointmentDetail.mutateAsync({ appointment_id });
    setAppointmentDetail(data);
    setAppointmentForm({
      ...appointmentForm,
      additional_information: data.information,
      dob: data.date_of_birth,
      email: data.email,
      end_date_time: data.end_date_time,
      focus_area: data.focus_area,
      gender: data.gender,
      name: data.name,
      start_date_time: data.start_date_time,
      timezone: momentTimezone.tz.guess(),
      selected_date: "",
      appointment_id: data.id,
      relationship_status: data.relationship_status,
      current_location: data.current_location,
      past_locations: data.past_locations,
      treatment_date_plan: data.treatment_date_plan,
    });
  };

  const init = async () => {
    if (!cart || Object.keys(cart).length === 0) {
      const res = await getCartQuery.mutateAsync(id ?? "");
      setCart(res.data || ({} as ICart));
      if (res.data?.kind === "appointment") {
        const appointmentData = res.data.custom_detail?.data;
        const appointmentId = typeof appointmentData === "object" ? appointmentData?.id : appointmentData;
        fetchAppointment(appointmentId || "");
      }
      return;
    }

    if (cart.kind === "appointment") {
      fetchAppointment(cart.custom_detail?.id || "");
    }
  };

  return (
    <Async request={init} skeleton={<Spin />}>
      <ShowIf condition={breakpoint > Breakpoints.sm}>
        <Suspense fallback={<Spin />}>
          <ContentDesktop
            navigate={navigate}
            cart={cart}
            totalMembershipDiscount={totalMembershipDiscount}
            totalOriginalPrice={totalOriginalPrice}
            totalShipping={totalShipping}
            handleCopy={handleCopy}
            shop={shop}
            showPopup={showPopup}
            setShowPopup={setShowPopup}
            appointmentDetail={appointmentDetail}
          />
        </Suspense>
      </ShowIf>

      <ShowIf condition={breakpoint <= Breakpoints.sm}>
        <Suspense fallback={<Spin />}>
          <ContentMobile
            navigate={navigate}
            cart={cart}
            totalMembershipDiscount={totalMembershipDiscount}
            totalOriginalPrice={totalOriginalPrice}
            totalShipping={totalShipping}
            handleCopy={handleCopy}
            shop={shop}
            showPopup={showPopup}
            setShowPopup={setShowPopup}
            appointmentDetail={appointmentDetail}
          />
        </Suspense>
      </ShowIf>
    </Async>
  );
};
