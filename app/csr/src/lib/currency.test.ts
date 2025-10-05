import { describe, expect, test } from "vitest";

import type { IShopPolicy } from "@/atoms";
import { convertISOCurrencyToSymbol, formatMoney } from "./currency";

describe("convertISOCurrencyToSymbol", () => {
  test("should return correct symbols for supported currencies", () => {
    expect(convertISOCurrencyToSymbol("usd")).toBe("$");
    expect(convertISOCurrencyToSymbol("eur")).toBe("€");
    expect(convertISOCurrencyToSymbol("gbp")).toBe("£");
  });

  test("should return the currency code for unsupported currencies", () => {
    expect(convertISOCurrencyToSymbol("xyz")).toBe("xyz");
  });
});

describe("formatMoney", () => {
  const policyWithDecimal = { show_decimal: true, thousand_separator: "," } as IShopPolicy;
  const policyWithoutDecimal = { show_decimal: false, thousand_separator: "," } as IShopPolicy;

  test("should format amount with decimals and thousand separators", () => {
    expect(formatMoney(1234.56, policyWithDecimal)).toBe("1,234.56");
  });

  test("should format amount without decimals and with thousand separators", () => {
    expect(formatMoney(1234.56, policyWithoutDecimal)).toBe("1,235");
  });

  test("should format amount without thousand separators", () => {
    const policy = { show_decimal: true, thousand_separator: "" } as IShopPolicy;
    expect(formatMoney(1234.56, policy)).toBe("1234.56");
  });
});
