import { phoneNumberCodes } from "@/lib/phone-number";
import { z } from "zod";

export interface AddressType {
  id: string;
  phone_country_code: string;
  phone_number: string;
  city: string;
  address: string;
  unit_number: string;
  building_name: string;
  country: string;
  postal_code: string;
  recipient: string;
  is_default: boolean;
  coordinates: string;
}

export interface IGetAddressResponse {
  data: AddressType[];
}

export interface IGetAddressDetailResponse {
  data: AddressType;
}

export const AddressSchema = z.object({
  email: z.string().optional(),
  recipient: z.string(),
  phone_country_code: z.enum(phoneNumberCodes),
  phone_number: z.string(),
  address: z.string(),
  coordinates: z.string(),
  unit_number: z.string().optional(),
  building_name: z.string().optional(),
  postal_code: z.string().optional(),
  is_default: z.boolean().optional().default(false),
  id: z.string().optional(),
  country: z.string().optional(),
});

export type IAddressSchema = z.infer<typeof AddressSchema>;
