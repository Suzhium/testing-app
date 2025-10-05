import { lazy } from "react";

const GuestAddressDesktop = lazy(() => import("./desktop/GuestAddressDesktop"));
const GuestAddressMobile = lazy(() => import("./mobile/GuestAddressMobile"));

export { GuestAddressDesktop, GuestAddressMobile };
