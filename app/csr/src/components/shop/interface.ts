import type { NavigateFunction } from "react-router-dom";

import type { IShopAtom, IShopFiltersKey } from "@/atoms/shop";
import type { Breakpoints } from "@/hooks/use-breakpoint";
import type { IProduct } from "@/models";

export interface ShopProps {
  shop: IShopAtom;
  navigate: NavigateFunction;
  breakpoint: Breakpoints;
  onUpdateFilter: (key: IShopFiltersKey, value: string) => void;
  onUpdatePage: (page: number) => void;
}

export interface ProductDetailProps {
  product: IProduct | null;
  shop: IShopAtom;
  recommendations: IProduct[];
  navigate: NavigateFunction;
  handleAddToCart: (product: IProduct, priceID: string, quantity: number) => void;
}

export interface ProductRecommendationProps {
  title: string;
  products: IProduct[];
  navigate: NavigateFunction;
  shop: IShopAtom;
}
