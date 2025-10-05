import type { NavigateFunction } from "react-router-dom";

import type { IShopAtom, IUserAtom } from "@/atoms";
import type { ICart, ICartProduct } from "@/models";

export type ConfirmationProps = {
  cart: ICart | null;
  products: ICartProduct[];
  services: ICartProduct[];
  totalProductPrice: number;
  totalProductMembershipDiscount: number;
  totalServicePrice: number;
  totalServiceMembershipDiscount: number;
  totalShipping: number;
  totalDiscount: number;
  totalMembershipDiscount: number;
  totalPrice: number;
  totalOriginalPrice: number;
  currency: string;
  user: IUserAtom;
  shop: IShopAtom;
  navigate: NavigateFunction;
};
