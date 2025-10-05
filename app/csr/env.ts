import { createEnv } from "@t3-oss/env-core";
import { z } from "zod";

const isDev = import.meta.env.DEV;

export const env = createEnv({
  clientPrefix: "VITE_",
  client: {
    VITE_APP_NAME: z.string(),
    VITE_ENABLE_DEVTOOLS: z
      .string()
      .default("false")
      .transform((s) => s !== "false" && s !== "0"),
    VITE_EDITOR: z.string().default("vscode"),
    VITE_ENABLE_MOCK: z
      .string()
      .default(isDev.toString())
      .transform((s) => s !== "false" && s !== "0"),
    VITE_APP_URL: z
      .string()
      .url()
      .transform((url) => url.replace(/\/+$/, "")),
    // APIs base url
    VITE_USER_SERVICE_URL: z
      .string()
      .url()
      .transform((url) => url.replace(/\/+$/, "")),
    VITE_MODULE_SERVICE_URL: z
      .string()
      .url()
      .transform((url) => url.replace(/\/+$/, "")),
    VITE_PAYMENT_SERVICE_URL: z
      .string()
      .url()
      .transform((url) => url.replace(/\/+$/, "")),
    VITE_CHAT_SERVICE_URL: z
      .string()
      .url()
      .transform((url) => url.replace(/\/+$/, "")),
    VITE_AUTH_SERVICE_URL: z
      .string()
      .url()
      .transform((url) => url.replace(/\/+$/, "")),
    VITE_APPOINTMENT_SERVICE_URL: z
      .string()
      .url()
      .transform((url) => url.replace(/\/+$/, "")),
    VITE_LEGACY_APP_URL: z
      .string()
      .url()
      .transform((url) => url.replace(/\/+$/, "")),
    VITE_POLLING_INTERVAL: z.number().default(10000),
    VITE_FIREBASE_URL: z
      .string()
      .url()
      .transform((url) => url.replace(/\/+$/, "")),
    VITE_GOOGLE_MAPS_API_KEY: z.string(),
    VITE_MAP_ID: z.string(),
    VITE_POSTHOG_KEY: z.string(),
    VITE_POSTHOG_HOST: z.string(),
    VITE_GOOGLE_CLIENT_ID: z.string(),
    VITE_GOOGLE_CLIENT_SECRET: z.string(),
    VITE_SSR_URL: z.string().url(),
  },
  emptyStringAsUndefined: true,
  runtimeEnv: import.meta.env,
  skipValidation: !isDev,
});
