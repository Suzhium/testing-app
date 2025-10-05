import { IShopPolicy } from "@/atoms";
import { TCurrency } from "@/types/locale";

export const convertISOCurrencyToSymbol = (currency: TCurrency): string => {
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
  if (!NON_CENTS_CURRENCY.includes(policy?.currency ?? "")) {
    finalAmount /= 100;
  }

  let formattedAmount = showDecimal ? finalAmount.toFixed(2) : finalAmount.toFixed(0);

  if (thousandSeparator) {
    formattedAmount = formattedAmount.replace(/\B(?=(\d{3})+(?!\d))/g, thousandSeparator);
  }

  return formattedAmount;
};

export const formatMoneyCurrency = (amount: number, currency: TCurrency, policy: IShopPolicy | null): string => {
  return `${convertISOCurrencyToSymbol(currency)}${formatMoney(amount, policy)}`;
};

/**
 * Formats a duration given in seconds into a human-readable string, rounded up to the nearest minute.
 *
 * @param seconds - The duration in seconds to format.
 * @returns A formatted string representing the duration in hours and minutes.
 *          Examples:
 *          - `formatDuration(5400)` returns `"1h 30min"`
 *          - `formatDuration(3600)` returns `"1h"`
 *          - `formatDuration(2700)` returns `"46min"`
 */
export const formatDuration = (seconds: number): string => {
  const totalMinutes = Math.ceil(seconds / 60);
  const hours = Math.floor(totalMinutes / 60);
  const remainingMinutes = totalMinutes % 60;

  if (hours) {
    return remainingMinutes ? `${hours}h ${remainingMinutes}min` : `${hours}h`;
  }

  return `${remainingMinutes}min`;
};
