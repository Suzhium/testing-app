"use client";

import { Toaster } from "@/components/ui/sonner";
import { queryClient } from "@/lib/query-client";
import { QueryClientProvider } from "@tanstack/react-query";
// import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

import { NuqsAdapter } from "nuqs/adapters/next/app";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      <NuqsAdapter>
        {children}
        <Toaster
          richColors
          position="bottom-right"
          toastOptions={{
            classNames: {
              toast: "bg-neutral-n0!",
              success: "bg-system-success-500! text-white!",
              error: "bg-system-danger-500! text-white!",
            },
          }}
        />
        {/* <ReactQueryDevtools initialIsOpen={false} /> */}
      </NuqsAdapter>
    </QueryClientProvider>
  );
}
