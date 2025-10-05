import type { IShopPolicy } from "@/atoms";

export const convertISOCurrencyToSymbol = (currency: string): string => {
  switch (currency) {
    case "sgd":
      return "S$";
    case "usd":
      return "$";
    case "eur":
      return "€";
    case "gbp":
      return "£";
    case "cny":
      return "¥";
    case "jpy":
      return "¥";
    case "krw":
      return "₩";
    case "idr":
      return "Rp";
    case "myr":
      return "RM";
    case "php":
      return "₱";
    case "thb":
      return "฿";
    case "vnd":
      return "₫";
    case "hkd":
      return "HK$";
    default:
      return currency;
  }
};

export const NON_CENTS_CURRENCY = ["bif", "clp", "djf", "gnf", "jpy", "kmf", "krw", "mga", "pyg", "rwf", "ugx", "vnd", "vuv", "xaf", "xof", "xpf"];

export const formatMoney = (amount: number, policy?: IShopPolicy | null): string => {
  const showDecimal = policy?.show_decimal ?? false;
  const thousandSeparator = policy?.thousand_separator ?? ",";

  let finalAmount = amount;
  if (NON_CENTS_CURRENCY.includes(policy?.currency ?? "")) {
    finalAmount *= 100;
  }

  let formattedAmount = showDecimal ? finalAmount.toFixed(2) : finalAmount.toFixed(0);

  if (thousandSeparator) {
    formattedAmount = formattedAmount.replace(/\B(?=(\d{3})+(?!\d))/g, thousandSeparator);
  }

  return formattedAmount;
};
