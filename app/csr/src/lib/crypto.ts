export async function generateKey(length = 256) {
  const key = await window.crypto.subtle.generateKey(
    {
      name: "AES-GCM",
      length,
    },
    true,
    ["encrypt", "decrypt"],
  );

  const rawKey = await window.crypto.subtle.exportKey("raw", key);
  return Buffer.from(rawKey).toString("base64");
}

export async function exportKey(key: CryptoKey) {
  return await window.crypto.subtle.exportKey("jwk", key);
}

export async function importKey(jwk: JsonWebKey) {
  return await window.crypto.subtle.importKey(
    "jwk",
    jwk,
    {
      name: "AES-GCM",
    },
    false,
    ["encrypt", "decrypt"],
  );
}

export async function encryptAESGCM(str: string, base64Key: string) {
  const keyBuffer = Buffer.from(base64Key, "base64");
  const key = await window.crypto.subtle.importKey("raw", keyBuffer, { name: "AES-GCM" }, false, ["encrypt"]);

  const encoded = new TextEncoder().encode(str);
  const iv = window.crypto.getRandomValues(new Uint8Array(12));
  const encrypted = await window.crypto.subtle.encrypt({ name: "AES-GCM", iv: iv }, key, encoded);

  // Combine IV and encrypted data
  const combined = new Uint8Array(iv.length + encrypted.byteLength);
  combined.set(iv, 0);
  combined.set(new Uint8Array(encrypted), iv.length);

  return Buffer.from(combined).toString("base64");
}

export async function decryptAESGCM(combined: string, base64Key: string) {
  const keyBuffer = Buffer.from(base64Key, "base64");

  const key = await window.crypto.subtle.importKey("raw", keyBuffer, { name: "AES-GCM" }, false, ["decrypt"]);

  const combinedArray = new Uint8Array(Buffer.from(combined, "base64"));
  const iv = combinedArray.slice(0, 12);
  const encrypted = combinedArray.slice(12);

  const decrypted = await window.crypto.subtle.decrypt({ name: "AES-GCM", iv: iv }, key, encrypted);
  const decoded = new TextDecoder().decode(decrypted);

  return decoded;
}

export const arrayBufferToBase64 = (buffer: ArrayBuffer) => {
  const bytes = new Uint8Array(buffer);
  let binary = "";
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i] ?? 0);
  }
  return btoa(binary);
};

export const base64ToArrayBuffer = (base64: string) => {
  const binaryString = atob(base64);
  const bytes = new Uint8Array(binaryString.length);
  for (let i = 0; i < binaryString.length; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes.buffer;
};

export const stringToBase64 = (str: string) => {
  return btoa(str);
};

export const encodedToBase64 = (str: string) => {
  const decoded = new TextEncoder().encode(str.padEnd(32, "0"));

  return Buffer.from(decoded).toString("base64");
};
