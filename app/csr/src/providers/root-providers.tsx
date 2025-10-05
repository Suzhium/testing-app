import { QueryClientProvider } from "@tanstack/react-query";
import { LazyMotion, MotionConfig, domMax } from "framer-motion";
import type { FC, PropsWithChildren } from "react";
import { I18nextProvider } from "react-i18next";

import { Toaster } from "@/components/common/sonner";
import { ThemeWrapper } from "@/components/theme/theme-wrapper";
import { i18n } from "@/i18n";
import { queryClient } from "@/lib/query-client";

const loadFeatures = () =>
  import("../framer-lazy-feature")
    .then((res) => res.default)
    .catch((e) => {
      console.error("Error loading framer-lazy-feature:", e);
      return domMax;
    });

export const RootProviders: FC<PropsWithChildren> = ({ children }) => (
  <I18nextProvider i18n={i18n}>
    <LazyMotion features={loadFeatures} strict key="framer">
      <MotionConfig
        transition={{
          type: "tween",
          duration: 0.15,
          ease: "easeInOut",
        }}
      >
        <QueryClientProvider client={queryClient}>
          <ThemeWrapper>
            {children}
            <Toaster richColors />
          </ThemeWrapper>
        </QueryClientProvider>
      </MotionConfig>
    </LazyMotion>
  </I18nextProvider>
);
