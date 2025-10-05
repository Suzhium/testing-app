import { describe, expect, test } from "vitest";

import { semverGreaterThan } from "./cache-buster";

describe("semverGreaterThan", () => {
  test("returns true when versionA is greater than versionB", () => {
    expect(semverGreaterThan("1.10.1", "1.9.0")).toBe(true);
  });

  test("returns false when versionA equals versionB", () => {
    expect(semverGreaterThan("1.0.0", "1.0.0")).toBe(false);
  });

  test("returns false when versionA is less than versionB", () => {
    expect(semverGreaterThan("1.0.0", "1.0.1")).toBe(false);
  });

  test("handles versions with different part counts", () => {
    expect(semverGreaterThan("1.0", "1.0.1")).toBe(false);
    expect(semverGreaterThan("1.0.1", "1.0")).toBe(true);
  });

  test("handles non-numeric parts gracefully", () => {
    expect(semverGreaterThan("1.0.1", "1.0.a")).toBe(true);
    expect(semverGreaterThan("1.0.a", "1.0.1")).toBe(false);
  });

  test("handles versions with build version", () => {
    expect(semverGreaterThan("1.10.1+1", "1.10.1.0")).toBe(true);
    expect(semverGreaterThan("1.0.2+99", "1.0.0+100")).toBe(true);
    expect(semverGreaterThan("0.2.2+9", "0.2.2+10")).toBe(false);
    expect(semverGreaterThan("0.7.1+1", "0.7.1+1")).toBe(false);
  });
});
