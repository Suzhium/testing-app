import { QueryClient } from "@tanstack/react-query";
import { FetchError } from "ofetch";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 10,
      refetchOnWindowFocus: false,
      retryDelay: 1000,
      retry(failureCount, error) {
        if (process.env.NODE_ENV === "development") return false;

        console.error(error);
        if (error instanceof FetchError && error.statusCode === undefined) {
          return false;
        }

        return !!(3 - failureCount);
      },
    },
  },
});

export { queryClient };
