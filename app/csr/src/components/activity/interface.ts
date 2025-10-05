import type { NavigateFunction } from "react-router-dom";

import type { IShopAtom } from "@/atoms";
import type { IAppointmentDetailsSchema, ICart } from "@/models";

export interface ActivityProps {
  navigate: NavigateFunction;
  handleSeeDetails: (cart: ICart) => void;
  handleLoadMore: () => Promise<void>;
  handleChangeTab: (tab: "ongoing" | "history") => void;
  tab: string;
  isLoading: boolean;
  carts: ICart[];
  hasNextPage: boolean;
  handleChangeFilter: (filter: "all" | "orders" | "membership" | "appointment" | "test" | "course") => Promise<void>;
  filter: string;
  shop: IShopAtom;
}

export interface ActivityDetailProps {
  navigate: NavigateFunction;
  cart: ICart;
  shop: IShopAtom;
  totalOriginalPrice: number;
  totalShipping: number;
  totalMembershipDiscount: number;
  handleCopy: (text: string) => void;
  showPopup: boolean;
  setShowPopup: (show: boolean) => void;
  appointmentDetail: Partial<IAppointmentDetailsSchema>;
}
