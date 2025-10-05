import { atomWithStorage } from "jotai/utils";

import { atomStorage } from "@/lib/jotai";
import type { AddressType } from "@/models/address";

export const addressAtom = atomWithStorage<AddressType[]>("address", [], atomStorage<AddressType[]>("local_storage"));
