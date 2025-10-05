import { atomWithStorage } from "jotai/utils";

import { atomStorage } from "@/lib/jotai";

export interface Module {
  id: string;
  header_img_url: string;
  title: string;
  pillar: string;
  is_free: boolean;
}

export type ModuleListType = Module[];

export type moduleCategories =
  | "IN_PROGRESS"
  | "MENS_HEALTH"
  | "FEMALE_WELLNESS_HORMONAL_HEALTH"
  | "FERTILITY_FAMILY_PLANNING"
  | "PREGNANCY_PARENTING"
  | "MENOPAUSE";

export type Modules = Partial<Record<moduleCategories, ModuleListType>>;

export interface IModuleAtom {
  modules: Modules;
  isInitialized: boolean;
}

export const moduleAtom = atomWithStorage<IModuleAtom>(
  "module",
  {
    modules: {},
    isInitialized: false,
  },
  atomStorage<IModuleAtom>("local_storage"),
);
