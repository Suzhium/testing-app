import { describe, expect, test } from "vitest";
import { arrayBufferToBase64, base64ToArrayBuffer, decryptAESGCM, encodedToBase64, encryptAESGCM, generateKey, stringToBase64 } from "./crypto";

describe("crypto", () => {
  test("should encrypt and decrypt correctly", async () => {
    const str = "Hello, World!";

    const key = await generateKey();

    const encrypted = await encryptAESGCM(str, key);
    const decrypted = await decryptAESGCM(encrypted, key);

    expect(decrypted).toBe(str);
    expect(decrypted).not.toBe("Goodbye, World!");
  });

  test("should decrypt known dataset properly", async () => {
    const str = "quick brown fox jumps over the lazy dog";
    const key = "MTIzNDU2Nzg5MDEyMzQ1Njc4OTAxMjM0NTY3ODkwMTI=";
    const ciphertext = "ZbUjmpCecAGPB/ybYj0G00XAwh+Q14ck10Vn1M37RgnsnED5/4yKceSVSIdGJHJw19SJv9JEa7atgyoYamh0vVDI7A==";

    const decrypted = await decryptAESGCM(ciphertext, key);

    expect(decrypted).toBe(str);
  });

  test("stringToBase64 should convert string to base64", () => {
    const str = "Hello";
    const expected = "SGVsbG8="; // equivalent to btoa("Hello")
    expect(stringToBase64(str)).toBe(expected);
  });

  test("arrayBufferToBase64 should convert ArrayBuffer to base64", () => {
    const buffer = new Uint8Array([72, 101, 108, 108, 111]).buffer;
    const expected = "SGVsbG8=";
    expect(arrayBufferToBase64(buffer)).toBe(expected);
  });

  test("base64ToArrayBuffer should convert base64 back to ArrayBuffer", () => {
    const base64 = "SGVsbG8=";
    const buffer = base64ToArrayBuffer(base64);
    const expected = new Uint8Array([72, 101, 108, 108, 111]);
    expect(new Uint8Array(buffer)).toEqual(expected);
  });

  test("encodedToBase64 should convert encoded string to base64", () => {
    const str = "test";
    const expected = "dGVzdDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA="; // "test" padded to 32 chars and encoded

    const result = encodedToBase64(str);

    expect(result).toBe(expected);
  });
});
