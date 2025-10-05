import * as Ably from "ably";

import { chatApiFetch } from "@/lib/api-fetch";
import type { IChatPostRequestTokenResponse } from "@/models";

// Create a singleton instance
let ablyClientInstance: Ably.Realtime | null = null;

// Function to get or initialize the Ably client
export const getAblyClient = (): Ably.Realtime => {
  if (!ablyClientInstance && typeof window !== "undefined") {
    ablyClientInstance = new Ably.Realtime({
      autoConnect: true,
      authCallback: async (_, callback) => {
        let token: Ably.TokenDetails | null = null;

        try {
          const tokenRequest = await chatApiFetch<IChatPostRequestTokenResponse>("/v1/request-token", {
            method: "POST",
          });
          token = tokenRequest.data;
        } catch (e) {
          callback(e instanceof Error ? e.message : "Unknown error occurred", null);
          return;
        }

        callback(null, token);
      },
    });
  }
  return ablyClientInstance as Ably.Realtime;
};

// For backward compatibility with existing code
export const ablyClient = typeof window !== "undefined" ? getAblyClient() : (null as unknown as Ably.Realtime);
