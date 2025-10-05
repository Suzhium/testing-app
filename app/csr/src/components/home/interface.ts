import type { NavigateFunction } from "react-router-dom";

import type { IModuleAtom, IUserAtom } from "@/atoms";
import type { IShopAtom } from "@/atoms/shop";
import type { Breakpoints } from "@/hooks/use-breakpoint";

export interface HomeProps {
  breakpoint: Breakpoints;
  navigate: NavigateFunction;
  user: IUserAtom;
  module: IModuleAtom;
  shop: IShopAtom;
}
