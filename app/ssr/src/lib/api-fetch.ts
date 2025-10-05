import Cookies from "js-cookie";
import { FetchError, type FetchOptions, ofetch } from "ofetch";

import { type ITokenAtom, generateBrowserId } from "@/atoms";
import { PATH_HOME } from "@/components/navbar-desktop-left";
import { ApiError } from "@/error/api";
import type { ILoginFormResponse, IRefreshTokenResponse, LoginV2Request } from "@/models";

import { getStorage, setStorage } from "./jotai";

let refreshPromise: Promise<IRefreshTokenResponse> | null = null;
let refreshCount = 0;

const OfetchBaseConfig: FetchOptions = {
  credentials: "include",
  retry: 3,
  retryDelay: 750,
  retryStatusCodes: [401, 408, 409, 425, 429, 500, 502, 503, 504],
  onRequest: async ({ options }) => {
    const header = new Headers(options.headers);

    // Atom for access token can't wait until the whole atom is loaded. Thus
    // we need to use getStorage to get the value of the atom directly from the
    // local storage.
    const token = getStorage<ITokenAtom>("token", {}, "cookie");

    header.set("Authorization", `Bearer ${token.accessToken}`);

    options.headers = header;

    if (options.method && options.method.toLowerCase() !== "get") {
      if (typeof options.body === "string") {
        options.body = JSON.parse(options.body);
      }
      if (!options.body) {
        options.body = {};
      }
    }
  },
  onResponse() {
    // TODO: response interceptor
  },
  async onResponseError(context) {
    if (context.request.toString().includes("/refresh-token") && context.response.status >= 400) {
      return kickUserOut();
    }

    if (context.response.status === 401) {
      await refreshToken();
    }

    throw new ApiError(context.response._data.error);
  },
};

export const userApiFetch = ofetch.create({
  ...OfetchBaseConfig,
  baseURL: process.env.NEXT_PUBLIC_API_SERVICE_USER?.replace(/\/+$/, ""), // Remove trailing slash if any
});

export const moduleApiFetch = ofetch.create({
  ...OfetchBaseConfig,
  baseURL: process.env.NEXT_PUBLIC_API_SERVICE_MODULE?.replace(/\/+$/, ""), // Remove trailing slash if any
});

export const paymentApiFetch = ofetch.create({
  ...OfetchBaseConfig,
  baseURL: process.env.NEXT_PUBLIC_API_SERVICE_PAYMENT?.replace(/\/+$/, ""), // Remove trailing slash if any
});

export const authApiFetch = ofetch.create({
  ...OfetchBaseConfig,
  baseURL: process.env.NEXT_PUBLIC_API_SERVICE_AUTH?.replace(/\/+$/, ""), // Remove trailing slash if any
});

export const appointmentApiFetch = ofetch.create({
  ...OfetchBaseConfig,
  baseURL: process.env.NEXT_PUBLIC_API_SERVICE_APPOINTMENT?.replace(/\/+$/, ""), // Remove trailing slash if any
});

export const chatApiFetch = ofetch.create({
  baseURL: process.env.NEXT_PUBLIC_API_SERVICE_CHAT?.replace(/\/+$/, ""), // Remove trailing slash if any
  credentials: "include",
  retry: 3,
  retryDelay: 750,
  retryStatusCodes: [401, 408, 409, 425, 429, 500, 502, 503, 504],
  onRequest: async ({ options }) => {
    const header = new Headers(options.headers);

    // Atom for access token can't wait until the whole atom is loaded. Thus
    // we need to use getStorage to get the value of the atom directly from the
    // local storage.
    const token = getStorage<ITokenAtom>("token", {}, "cookie");

    header.set("Authorization", `Bearer ${token.accessToken}`);

    options.headers = header;
    if (options.method && options.method.toLowerCase() !== "get") {
      if (typeof options.body === "string") {
        options.body = JSON.parse(options.body);
      }
      if (!options.body) {
        options.body = {};
      }
    }
  },
  onResponse() {
    // TODO: response interceptor
  },
  async onResponseError(context) {
    if (context.response.status === 401) {
      await refreshToken();
    }
  },
});

export const firebaseAPIFetch = ofetch.create({
  ...OfetchBaseConfig,
  baseURL: process.env.NEXT_PUBLIC_API_SERVICE_FIREBASE?.replace(/\/+$/, ""), // Remove trailing slash if any
});

const guestLogin = async (browserId: string) => {
  const response = await userApiFetch<ILoginFormResponse>("/v2/user/login", {
    method: "POST",
    body: { browser_id: browserId } as LoginV2Request,
  });

  setStorage(
    "token",
    {
      accessToken: response.data.access_token,
      refreshToken: response.data.refresh_token,
      expiresAt: response.data.expires_at,
      issuedAt: response.data.issued_at,
      isAuthenticated: true,
      isInitialized: true,
      role: "guest",
    } as ITokenAtom,
    "cookie",
  );
};

const kickUserOut = async () => {
  let browserID = getStorage<string>("browserId", "", "cookie");
  if (!browserID) {
    browserID = generateBrowserId();
    setStorage("browserId", browserID, "cookie");
  }

  for (const key in ["register", "token"]) {
    Cookies.remove(Buffer.from(key).toString("base64"));
  }

  localStorage.clear();

  await guestLogin(browserID);

  if (window.location.pathname === PATH_HOME) return;

  // Redirect the user to the homepage, if the user is not currently on the SEO-optimized pages, eg. /learn, and /navigate.
  const seoOptimizedPathsRegex = [
    /^\/learn\/courses\/[^/]+$/, // Matches /learn/courses/{courseID} but not subpages
    /^\/learn\/modules\/[^/]+$/, // Matches /learn/modules/{moduleId} but not subpages
    /^\/navigate/,
  ];
  if (!seoOptimizedPathsRegex.some((regex) => regex.test(window.location.pathname))) {
    window.location.href = `${PATH_HOME}?sessionExpired=true`;
  }
};

export const getFetchErrorMessage = (error: Error) => {
  if (error instanceof FetchError) {
    try {
      const json = error.response?._data;
      const { message } = json;
      return `${message || error.message}`;
    } catch {
      return error.message;
    }
  }

  return error.message;
};

export const refreshToken = async () => {
  if (refreshPromise) {
    // delay before refreshing
    await new Promise((resolve) => setTimeout(resolve, 250 + Math.random() * 1000));
  } else if (refreshCount >= 3) {
    return kickUserOut();
  }

  if (!refreshPromise && refreshCount < 3) {
    try {
      const token = getStorage<ITokenAtom>("token", {}, "cookie");

      refreshPromise = userApiFetch<IRefreshTokenResponse>("/v1/user/refresh-token", {
        method: "POST",
        body: {
          refresh_token: token.refreshToken,
        },
      });
      const res = (await refreshPromise) as IRefreshTokenResponse;

      setStorage(
        "token",
        {
          accessToken: res.data.access_token,
          refreshToken: token.refreshToken,
          expiresAt: token.expiresAt,
          issuedAt: token.issuedAt,
          isAuthenticated: true,
          isInitialized: true,
          role: token.role,
        },
        "cookie",
      );

      refreshCount = 0;
    } catch {
      refreshCount++;

      if (refreshCount >= 3) kickUserOut();
    } finally {
      refreshPromise = null;
    }
  }
};
