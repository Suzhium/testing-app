// IMPORTANT: This library must be imported before any other imports
import { scan } from "react-scan";

import { env } from "@env";

import * as React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import "@radix-ui/themes/styles.css";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { PostHogProvider } from "posthog-js/react";
import { HelmetProvider } from "react-helmet-async";

import { RootProviders } from "@/providers/root-providers";

import "./styles/index.scss";
import "./i18n";
import CacheBuster from "./components/cache-buster";
import { router } from "./router";

if (env.VITE_ENABLE_DEVTOOLS && typeof window !== "undefined") {
  scan({
    enabled: false,
    log: true, // logs render info to console (default: false)
  });
}

// biome-ignore lint:
ReactDOM.createRoot(document.querySelector("#root")!).render(
  <React.StrictMode>
    <PostHogProvider apiKey={env.VITE_POSTHOG_KEY} options={{ api_host: env.VITE_POSTHOG_HOST, person_profiles: "always", autocapture: true }}>
      <CacheBuster>
        <GoogleOAuthProvider clientId={env.VITE_GOOGLE_CLIENT_ID}>
          <RootProviders>
            <HelmetProvider context={{}}>
              <RouterProvider router={router} />
            </HelmetProvider>
          </RootProviders>
        </GoogleOAuthProvider>
      </CacheBuster>
    </PostHogProvider>
  </React.StrictMode>,
);
