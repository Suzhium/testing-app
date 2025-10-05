import type { NavigateFunction } from "react-router-dom";

import type { IShopAtom } from "@/atoms/shop";
import type { Breakpoints } from "@/hooks/use-breakpoint";
import type { ICartProduct, IProduct } from "@/models";

export interface CartProps {
  navigate: NavigateFunction;
  handleCheckout: () => Promise<void>;
  shop: IShopAtom;
  breakpoint: Breakpoints;
  recommendations: IProduct[];
  handleAddToCart: (product: ICartProduct, priceID: string, quantity: number, executionTime: number) => void;
  handleDeleteFromCart: (products: ICartProduct[]) => void;
  handleClearCart: () => void;
  products: ICartProduct[];
  services: ICartProduct[];
  totalItems: number;
  totalPrice: number;
  totalOriginalPrice: number;
  totalDiscount: number;
  totalShipping: number;
  totalMembershipDiscount: number;
  currency: string;
  isLoading: boolean;
}

export interface ItemProps {
  shop: IShopAtom;
  item: ICartProduct;
  isLast: boolean;
  handleAddToCart: (product: ICartProduct, priceID: string, quantity: number, executionTime: number) => void;
  handleDeleteFromCart: (products: ICartProduct[]) => void;
}
