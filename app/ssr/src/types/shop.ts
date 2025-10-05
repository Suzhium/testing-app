export type TShopPolicy = {
  country: string;
  country_code: string;
  currency: string;
  shipping_fee_cents: number;
  free_shipping_threshold_cents: number;
  show_decimal: boolean;
  thousand_separator: string;
  appointment_price_cents: number;
  non_cents: boolean;
};
