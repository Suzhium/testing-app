/// <reference types="vite/client" />

interface ImportMetaEnv {
  VITE_APP_NAME: string
  VITE_APP_URL: string
  VITE_USER_SERVICE_URL: string
  VITE_MODULE_SERVICE_URL: string
  VITE_PAYMENT_SERVICE_URL: string
  VITE_CHAT_SERVICE_URL: string
  VITE_ENABLE_DEVTOOLS: string
  VITE_EDITOR: string
  VITE_ENABLE_MOCK: string
  VITE_LEGACY_APP_URL: string
  VITE_POLLING_INTERVAL: number
  VITE_GOOGLE_MAPS_API_KEY: string
  VITE_MAP_ID: string
  VITE_POSTHOG_KEY: string
  VITE_POSTHOG_HOST: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
