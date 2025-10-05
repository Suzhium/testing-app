import type { Stripe, StripeElements } from "@stripe/stripe-js";
import type { Dispatch, SetStateAction } from "react";
import type { NavigateFunction } from "react-router-dom";

import type { IPaymentMethodAtom, PaymentMethod } from "@/atoms";
import type { IShopAtom } from "@/atoms/shop";
import type { ICartProduct } from "@/models";
import type { AddressType } from "@/models/address";

import type { AddressModalType } from "../account/desktop/sections/address/AddressModal";

export type CheckoutStep = "DELIVERY" | "PAYMENT";

export interface CheckoutProps {
  stripePromise: Promise<Stripe | null> | null;
  clientSecret: string;
  step: CheckoutStep;
  setStep: Dispatch<SetStateAction<CheckoutStep>>;
  navigate: NavigateFunction;
  paymentMethod: IPaymentMethodAtom;
  shop: IShopAtom;
  setShop: (value: IShopAtom) => void;
  isLoading: boolean;
  onContinue: () => Promise<void>;
  onApplyCode: () => Promise<void>;
  promoCode: string;
  onChangePromoCode: (e: React.FormEvent<HTMLInputElement>) => void;
  isPromoCodeValid: boolean | null;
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
  isPopoverOpen: boolean;
  setIsPopoverOpen: React.Dispatch<React.SetStateAction<boolean>>;
  handleSubmit: (stripe: Stripe | null, elements: StripeElements | null) => (event: React.FormEvent<HTMLFormElement>) => Promise<void>;
  setSelectedPaymentMethod: (value: PaymentMethod | null) => void;
  setAddresses: (addresses: AddressType[]) => void;
  addresses: AddressType[];
  setAddress: (addresses: AddressType | null) => void;
  address: AddressType | null;
  setModalState: Dispatch<SetStateAction<AddressModalType>>;
  modalState: AddressModalType;
  handleSelectAddress: (address: AddressType) => void;
  updateShipping: (address: AddressType | null) => Promise<void>;
  editedAddress: AddressType | null;
  setEditedAddress: (addresses: AddressType | null) => void;
}

export type CheckoutPaymentProps = CheckoutProps;

export interface ItemsProps {
  products: ICartProduct[];
  shop: IShopAtom;
}
