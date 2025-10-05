// Taken from app/csr/src/lib/currency.ts
export type TCurrency = "sgd" | "usd" | "eur" | "gbp" | "cny" | "jpy" | "krw" | "idr" | "myr" | "php" | "thb" | "vnd" | "hkd";

export type TCountryCode = "sgp" | "idn" | "mys" | "tha" | "phl" | "kor" | "jpn" | "hkg";

export type TLanguage = string;

export type TThousandSeparator = "," | ".";

export type TPrice = {
  price: number;
  country: string;
  country_code: TCountryCode;
  thousand_separator: TThousandSeparator;
  currency: TCurrency;
  non_cents: boolean;
  show_decimal: boolean;
  price_stripe_id: string;
  product_stripe_id: string;
};
