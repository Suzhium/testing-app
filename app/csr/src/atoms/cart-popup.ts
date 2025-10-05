import { atomWithStorage } from "jotai/utils";

import { atomStorage } from "@/lib/jotai";

export interface ICartPopup {
  id?: string;
  priceId?: string;
  showPopup: boolean;
  quantity?: number;
  title?: string;
  currency?: string;
  finalPrice?: number;
  originalPrice?: number;
  discount?: number;
  discountPercentage?: number;
  imageUrl?: string;
}

export const cartPopupAtom = atomWithStorage<ICartPopup>(
  "cartpopup",
  {
    showPopup: false,
  },
  atomStorage<ICartPopup>("local_storage"),
);
