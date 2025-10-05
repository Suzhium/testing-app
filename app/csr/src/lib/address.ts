import type { AddressType } from "@/models/address";

export const combineAddress = (address?: AddressType | null): string => {
  return `${address?.building_name} ${address?.building_name.trim() && address.unit_number && ","} ${address?.unit_number}`;
};
