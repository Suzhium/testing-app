import { atomWithStorage } from "jotai/utils";

import { atomStorage } from "@/lib/jotai";
import type { ICart, IMetadataPagination, IProduct } from "@/models";
import { TLearnPaymentMethod } from "@/types/learn";

export interface IShopFilters {
  lifeStage?: string;
  productType?: string;
}

export interface IShopAvailableFilters {
  lifeStage: {
    title: string;
    value: string;
  }[];
  productType: {
    title: string;
    value: string;
  }[];
}

export interface IShopPolicy {
  country: string;
  country_code: string;
  currency: string;
  shipping_fee_cents: number;
  free_shipping_threshold_cents: number;
  show_decimal: boolean;
  thousand_separator: string;
  appointment_price_cents: number;
  non_cents: boolean;
}

export type IShopFiltersKey = keyof IShopFilters;

export interface IShopAtom {
  stripe: {
    publishableKey: string;
    clientSecret: string | null;
    paymentMethodId: string | null;
    selectedPaymentMethod: TLearnPaymentMethod | null;
    currency: string | null;
    amountCents: number | null;
  };
  productList: IProduct[];
  productPagination: IMetadataPagination;
  cart: ICart | null;
  filters: IShopFilters;
  availableFilters: IShopAvailableFilters;
  shopPolicy: IShopPolicy | null;
  shopPolicies: { [country: string]: IShopPolicy };
  isInitialized: boolean;
}

export const DEFAULT_SHOP_ATOM: IShopAtom = {
  stripe: {
    publishableKey: "",
    clientSecret: null,
    paymentMethodId: null,
    currency: null,
    amountCents: null,
    selectedPaymentMethod: null,
  },
  productList: [],
  productPagination: {
    limit: 10,
    page: 1,
    total: 0,
    total_page: 0,
  },
  filters: {
    lifeStage: "",
    productType: "",
  },
  availableFilters: {
    lifeStage: [],
    productType: [],
  },
  cart: null,
  shopPolicy: null,
  shopPolicies: {},
  isInitialized: false,
};

export const shopAtom = atomWithStorage<IShopAtom>("shop", DEFAULT_SHOP_ATOM, atomStorage<IShopAtom>("local_storage"));
